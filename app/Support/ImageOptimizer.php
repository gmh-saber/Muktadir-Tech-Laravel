<?php

namespace App\Support;

use Illuminate\Support\Facades\Log;

class ImageOptimizer
{
    private const SKIP_FOLDERS = ['contact'];

    private const RASTER_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp'];

    /**
     * Upload folder profiles: max width for primary WebP, primary quality, and responsive widths.
     *
     * @var array<string, array{max: int, quality: int, variants: array<int, int>}>
     */
    private const FOLDER_PROFILES = [
        'banners'           => ['max' => 1000, 'quality' => 74, 'variants' => [720 => 72, 640 => 72, 420 => 74]],
        'branding'          => ['max' => 512,  'quality' => 84, 'variants' => [192 => 82]],
        'branding/favicon'  => ['max' => 128,  'quality' => 86, 'variants' => []],
        'popups'            => ['max' => 900,  'quality' => 75, 'variants' => [720 => 72, 640 => 72]],
        'landing'           => ['max' => 1000, 'quality' => 75, 'variants' => [720 => 72, 640 => 72]],
        'products'          => ['max' => 800,  'quality' => 76, 'variants' => [400 => 75, 250 => 75]],
        'products/variants' => ['max' => 800,  'quality' => 76, 'variants' => [400 => 75, 250 => 75]],
        'products/brands'   => ['max' => 400,  'quality' => 78, 'variants' => [200 => 76]],
        'brands'            => ['max' => 400,  'quality' => 78, 'variants' => [200 => 76]],
        'categories'        => ['max' => 400,  'quality' => 78, 'variants' => [200 => 76]],
        'media'             => ['max' => 1000, 'quality' => 75, 'variants' => [720 => 72, 640 => 72]],
    ];

    /**
     * Generate _opt WebP and responsive derivatives for a newly uploaded file under public/uploads/.
     */
    public static function optimizePublicUpload(string $relativePath, bool $force = false): bool
    {
        if (! self::canEncodeWebp()) {
            return false;
        }

        $relative = ltrim(str_replace('\\', '/', trim($relativePath)), '/');
        if (! str_starts_with($relative, 'uploads/') || str_starts_with($relative, 'uploads/_opt/')) {
            return false;
        }

        $subPath = substr($relative, strlen('uploads/'));
        $folder = trim(dirname($subPath), '.');
        if ($folder !== '' && in_array(explode('/', $folder)[0], self::SKIP_FOLDERS, true)) {
            return false;
        }

        $ext = strtolower(pathinfo($subPath, PATHINFO_EXTENSION));
        if (! in_array($ext, self::RASTER_EXTENSIONS, true)) {
            return false;
        }

        $srcFull = public_path($relative);
        if (! is_file($srcFull) || filesize($srcFull) === 0) {
            return false;
        }

        $dotPos = strrpos($subPath, '.');
        $baseSub = $dotPos !== false ? substr($subPath, 0, $dotPos) : $subPath;
        $primaryOptRel = 'uploads/_opt/' . $baseSub . '.webp';
        $primaryOptFull = public_path($primaryOptRel);

        $isFavicon = $folder === 'branding/favicon' || self::matchesConfiguredFavicon($relative);
        $profile = $isFavicon
            ? self::FOLDER_PROFILES['branding/favicon']
            : self::profileForFolder($folder);

        if (! $force && self::isUpToDate($srcFull, $primaryOptFull, $profile['variants'], $baseSub)) {
            return false;
        }

        self::ensureMemoryHeadroom();

        $info = @getimagesize($srcFull);
        if (! $info || empty($info[0]) || empty($info[1]) || empty($info[2])) {
            return false;
        }

        [$origW, $origH, $imageType] = [$info[0], $info[1], $info[2]];
        if ($origW > 8000 || $origH > 8000) {
            return false;
        }

        if ($imageType === IMAGETYPE_GIF && self::isAnimatedGif($srcFull)) {
            return false;
        }

        $srcImg = self::loadGdImage($srcFull, $imageType);
        if (! $srcImg) {
            return false;
        }

        try {
            if ($imageType === IMAGETYPE_JPEG) {
                $srcImg = self::applyJpegExifOrientation($srcImg, $srcFull);
                $origW = imagesx($srcImg);
                $origH = imagesy($srcImg);
            }

            if (function_exists('imagepalettetotruecolor')) {
                @imagepalettetotruecolor($srcImg);
            }
            imagealphablending($srcImg, true);
            imagesavealpha($srcImg, true);

            if (explode('/', $folder)[0] === 'branding') {
                [$srcImg, $origW, $origH] = self::trimTransparentBounds($srcImg, $origW, $origH, $isFavicon);
            }

            $origMtime = @filemtime($srcFull) ?: time();
            $optDir = dirname($primaryOptFull);
            if (! is_dir($optDir)) {
                @mkdir($optDir, 0775, true);
            }

            $wrote = self::writeResizedWebp(
                $srcImg,
                $origW,
                $origH,
                $profile['max'],
                $primaryOptFull,
                $profile['quality'],
                $origMtime
            );

            foreach ($profile['variants'] as $variantWidth => $variantQuality) {
                if ($origW > $variantWidth) {
                    $variantFull = public_path('uploads/_opt/' . $baseSub . "-{$variantWidth}.webp");
                    self::writeResizedWebp(
                        $srcImg,
                        $origW,
                        $origH,
                        $variantWidth,
                        $variantFull,
                        $variantQuality,
                        $origMtime
                    );
                }
            }

            return $wrote;
        } catch (\Throwable $e) {
            Log::warning("ImageOptimizer failed for {$relative}: " . $e->getMessage());

            return false;
        } finally {
            imagedestroy($srcImg);
        }
    }

    /**
     * Remove generated _opt WebP and responsive derivatives when an upload is deleted.
     */
    public static function deleteOptimizedVariants(string $relativePath): void
    {
        $relative = ltrim(str_replace('\\', '/', trim($relativePath)), '/');
        if (! str_starts_with($relative, 'uploads/') || str_starts_with($relative, 'uploads/_opt/')) {
            return;
        }

        $subPath = substr($relative, strlen('uploads/'));
        $dotPos = strrpos($subPath, '.');
        $baseSub = $dotPos !== false ? substr($subPath, 0, $dotPos) : $subPath;

        $primary = public_path('uploads/_opt/' . $baseSub . '.webp');
        if (is_file($primary)) {
            @unlink($primary);
        }

        $pattern = public_path('uploads/_opt/' . $baseSub . '-*.webp');
        foreach (glob($pattern) ?: [] as $variantFile) {
            if (is_file($variantFile)) {
                @unlink($variantFile);
            }
        }
    }

    /**
     * Optimize all eligible existing raster images in public/uploads/.
     *
     * @return array{scanned: int, optimized: int, skipped: int}
     */
    public static function optimizeAllExisting(bool $force = false): array
    {
        $root = public_path('uploads');
        if (! is_dir($root)) {
            return ['scanned' => 0, 'optimized' => 0, 'skipped' => 0];
        }

        $scanned = 0;
        $optimized = 0;
        $skipped = 0;

        $it = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($root, \FilesystemIterator::SKIP_DOTS)
        );

        foreach ($it as $fileInfo) {
            /** @var \SplFileInfo $fileInfo */
            if (! $fileInfo->isFile()) {
                continue;
            }

            $full = str_replace('\\', '/', $fileInfo->getPathname());
            $base = str_replace('\\', '/', $root) . '/';
            if (! str_starts_with($full, $base)) {
                continue;
            }

            $sub = substr($full, strlen($base));
            if (str_starts_with($sub, '_opt/')) {
                continue;
            }

            $ext = strtolower($fileInfo->getExtension());
            if (! in_array($ext, self::RASTER_EXTENSIONS, true)) {
                continue;
            }

            $scanned++;
            if (self::optimizePublicUpload('uploads/' . $sub, $force)) {
                $optimized++;
            } else {
                $skipped++;
            }
        }

        return ['scanned' => $scanned, 'optimized' => $optimized, 'skipped' => $skipped];
    }

    /** @return array{max: int, quality: int, variants: array<int, int>} */
    public static function profileForFolder(string $folder): array
    {
        $folder = trim($folder, '/');
        if (isset(self::FOLDER_PROFILES[$folder])) {
            return self::FOLDER_PROFILES[$folder];
        }

        $top = explode('/', $folder)[0];
        if (isset(self::FOLDER_PROFILES[$top])) {
            return self::FOLDER_PROFILES[$top];
        }

        return ['max' => 1000, 'quality' => 82, 'variants' => [640 => 80]];
    }

    private static function canEncodeWebp(): bool
    {
        return extension_loaded('gd')
            && function_exists('imagewebp')
            && function_exists('imagecreatetruecolor');
    }

    /** @param array<int, int> $variants */
    private static function isUpToDate(string $srcFull, string $primaryOptFull, array $variants, string $baseSub): bool
    {
        $srcMtime = @filemtime($srcFull) ?: 0;
        if (! is_file($primaryOptFull) || filesize($primaryOptFull) === 0 || (@filemtime($primaryOptFull) ?: 0) < $srcMtime) {
            return false;
        }

        // Also check whether expected smaller variants are missing for larger originals.
        $info = @getimagesize($srcFull);
        if (! $info || empty($info[0])) {
            return true;
        }
        $origW = $info[0];
        foreach (array_keys($variants) as $width) {
            if ($origW > $width) {
                $vFull = public_path('uploads/_opt/' . $baseSub . "-{$width}.webp");
                if (! is_file($vFull) || filesize($vFull) === 0 || (@filemtime($vFull) ?: 0) < $srcMtime) {
                    return false;
                }
            }
        }

        return true;
    }

    private static function writeResizedWebp(
        \GdImage $src,
        int $origW,
        int $origH,
        int $maxWidth,
        string $destPath,
        int $quality,
        int $origMtime
    ): bool {
        $targetW = $origW > $maxWidth ? $maxWidth : $origW;
        $targetH = $origW > $maxWidth
            ? max(1, (int) round($origH * ($targetW / $origW)))
            : $origH;

        $dst = imagecreatetruecolor($targetW, $targetH);
        if (! $dst) {
            return false;
        }

        try {
            imagealphablending($dst, false);
            imagesavealpha($dst, true);
            $transparent = imagecolorallocatealpha($dst, 0, 0, 0, 127);
            imagefilledrectangle($dst, 0, 0, $targetW, $targetH, $transparent);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, $targetW, $targetH, $origW, $origH);

            $tmp = $destPath . '.tmp-' . bin2hex(random_bytes(4));
            if (! @imagewebp($dst, $tmp, $quality) || ! is_file($tmp) || filesize($tmp) === 0) {
                @unlink($tmp);

                return false;
            }

            if (! @rename($tmp, $destPath)) {
                @unlink($tmp);

                return false;
            }

            @touch($destPath, max(time(), $origMtime));

            return true;
        } finally {
            imagedestroy($dst);
        }
    }

    /**
     * Crop transparent outer padding from branding assets (logos exported inside square canvases)
     * so CSS heights (e.g. h-14) render the graphic at full visual size.
     *
     * @return array{0: \GdImage, 1: int, 2: int}
     */
    private static function trimTransparentBounds(\GdImage $src, int $w, int $h, bool $square = false): array
    {
        if ($w < 32 || $h < 32) {
            return [$src, $w, $h];
        }

        $step = ($w > 1200 || $h > 1200) ? 2 : 1;
        $minX = $w;
        $minY = $h;
        $maxX = -1;
        $maxY = -1;

        for ($y = 0; $y < $h; $y += $step) {
            for ($x = 0; $x < $w; $x += $step) {
                $alpha = (imagecolorat($src, $x, $y) >> 24) & 0x7F;
                if ($alpha < 118) {
                    if ($x < $minX) {
                        $minX = $x;
                    }
                    if ($y < $minY) {
                        $minY = $y;
                    }
                    if ($x > $maxX) {
                        $maxX = $x;
                    }
                    if ($y > $maxY) {
                        $maxY = $y;
                    }
                }
            }
        }

        if ($maxX <= $minX || $maxY <= $minY) {
            return [$src, $w, $h];
        }

        $cropW = $maxX - $minX + 1;
        $cropH = $maxY - $minY + 1;
        // Skip trivial <10% border trims so already-tight logos keep exact bounds.
        if ($cropW >= (int) ($w * 0.9) && $cropH >= (int) ($h * 0.9)) {
            return [$src, $w, $h];
        }

        $pad = max(4, (int) round(min($cropW, $cropH) * 0.015));
        $x0 = max(0, $minX - $pad);
        $y0 = max(0, $minY - $pad);
        $x1 = min($w - 1, $maxX + $pad);
        $y1 = min($h - 1, $maxY + $pad);

        $finalW = $x1 - $x0 + 1;
        $finalH = $y1 - $y0 + 1;

        if ($square) {
            $side = max($finalW, $finalH);
            $canvas = imagecreatetruecolor($side, $side);
            if (! $canvas) {
                return [$src, $w, $h];
            }
            imagealphablending($canvas, false);
            imagesavealpha($canvas, true);
            $clear = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
            imagefilledrectangle($canvas, 0, 0, $side - 1, $side - 1, $clear);
            $dstX = (int) floor(($side - $finalW) / 2);
            $dstY = (int) floor(($side - $finalH) / 2);
            imagecopy($canvas, $src, $dstX, $dstY, $x0, $y0, $finalW, $finalH);
            imagedestroy($src);

            return [$canvas, $side, $side];
        }

        $cropped = @imagecrop($src, [
            'x'      => $x0,
            'y'      => $y0,
            'width'  => $finalW,
            'height' => $finalH,
        ]);

        if (! $cropped) {
            return [$src, $w, $h];
        }

        imagealphablending($cropped, true);
        imagesavealpha($cropped, true);
        imagedestroy($src);

        return [$cropped, imagesx($cropped), imagesy($cropped)];
    }

    private static function matchesConfiguredFavicon(string $relative): bool
    {
        if (! function_exists('setting')) {
            return false;
        }
        try {
            $fav = ltrim(str_replace('\\', '/', trim((string) setting('favicon', ''))), '/');

            return $fav !== '' && $fav === $relative;
        } catch (\Throwable) {
            return false;
        }
    }

    private static function loadGdImage(string $path, int $imageType): \GdImage|false
    {
        return match ($imageType) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($path),
            IMAGETYPE_PNG  => @imagecreatefrompng($path),
            IMAGETYPE_WEBP => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($path) : false,
            IMAGETYPE_GIF  => function_exists('imagecreatefromgif') ? @imagecreatefromgif($path) : false,
            IMAGETYPE_BMP  => function_exists('imagecreatefrombmp') ? @imagecreatefrombmp($path) : false,
            default        => false,
        };
    }

    private static function applyJpegExifOrientation(\GdImage $img, string $path): \GdImage
    {
        if (! function_exists('exif_read_data')) {
            return $img;
        }

        $exif = @exif_read_data($path);
        $orientation = (int) ($exif['Orientation'] ?? 1);

        return match ($orientation) {
            3 => imagerotate($img, 180, 0) ?: $img,
            6 => imagerotate($img, -90, 0) ?: $img,
            8 => imagerotate($img, 90, 0) ?: $img,
            default => $img,
        };
    }

    private static function isAnimatedGif(string $path): bool
    {
        $fh = @fopen($path, 'rb');
        if (! $fh) {
            return false;
        }

        $frames = 0;
        while (! feof($fh) && $frames < 2) {
            $chunk = fread($fh, 1024 * 64);
            if ($chunk === false || $chunk === '') {
                break;
            }
            $frames += preg_match_all('#\x00\x21\xF9\x04.{4}\x00(\x2C|\x21)#s', $chunk);
        }
        fclose($fh);

        return $frames > 1;
    }

    private static function ensureMemoryHeadroom(): void
    {
        $limit = ini_get('memory_limit');
        if (! is_string($limit) || $limit === '-1') {
            return;
        }

        $bytes = match (strtoupper(substr($limit, -1))) {
            'G' => (int) $limit * 1024 * 1024 * 1024,
            'M' => (int) $limit * 1024 * 1024,
            'K' => (int) $limit * 1024,
            default => (int) $limit,
        };

        if ($bytes > 0 && $bytes < 256 * 1024 * 1024) {
            @ini_set('memory_limit', '256M');
        }
    }
}
