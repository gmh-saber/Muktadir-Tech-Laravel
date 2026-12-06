<?php

namespace Tests\Feature;

use App\Models\Banner;
use App\Support\ImageOptimizer;
use App\Support\PublicUploader;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class ImageOptimizationTest extends TestCase
{
    use RefreshDatabase;

    private string $tempFolder;

    protected function setUp(): void
    {
        parent::setUp();
        $this->tempFolder = 'banners/test-' . Str::random(8);
    }

    protected function tearDown(): void
    {
        foreach ([
            public_path('uploads/' . $this->tempFolder),
            public_path('uploads/_opt/' . $this->tempFolder),
        ] as $dir) {
            if (is_dir($dir)) {
                foreach (glob($dir . '/*') ?: [] as $f) {
                    @unlink($f);
                }
                @rmdir($dir);
            }
        }
        parent::tearDown();
    }

    public function test_banner_and_home_prefer_optimized_webp_and_responsive_variants(): void
    {
        $filename = 'hero-' . Str::random(6) . '.png';
        $relative = 'uploads/' . $this->tempFolder . '/' . $filename;
        $dir = public_path('uploads/' . $this->tempFolder);
        @mkdir($dir, 0775, true);
        file_put_contents(public_path($relative), str_repeat('P', 256));

        $baseSub = substr($relative, strlen('uploads/'));
        $baseNoExt = substr($baseSub, 0, -4);
        $optDir = public_path('uploads/_opt/' . $this->tempFolder);
        @mkdir($optDir, 0775, true);

        $optPrimary = public_path('uploads/_opt/' . $baseNoExt . '.webp');
        $opt640 = public_path('uploads/_opt/' . $baseNoExt . '-640.webp');
        $opt420 = public_path('uploads/_opt/' . $baseNoExt . '-420.webp');
        file_put_contents($optPrimary, 'WEBP1000');
        file_put_contents($opt640, 'WEBP640');
        file_put_contents($opt420, 'WEBP420');
        @touch($optPrimary, time() + 2);
        @touch($opt640, time() + 2);
        @touch($opt420, time() + 2);

        Banner::create([
            'title'     => 'Test Hero',
            'placement' => 'hero',
            'style'     => 'hero_slider',
            'position'  => 1,
            'is_active' => true,
            'image'     => $relative,
        ]);

        Banner::create([
            'title'     => 'Test Side',
            'placement' => 'hero_side',
            'style'     => 'promo_card',
            'position'  => 1,
            'is_active' => true,
            'image'     => $relative,
        ]);

        $this->assertSame('uploads/_opt/' . $baseNoExt . '.webp', optimized_upload_path($relative));
        $this->assertSame('uploads/_opt/' . $baseNoExt . '-640.webp', responsive_upload_variant($relative, 640));
        $this->assertSame('uploads/_opt/' . $baseNoExt . '-420.webp', responsive_upload_variant($relative, 420));

        $resp = $this->get('/');
        $resp->assertOk();
        $html = $resp->getContent();
        $this->assertStringContainsString('uploads/_opt/' . $baseNoExt . '.webp', $html);
        $this->assertStringContainsString('uploads/_opt/' . $baseNoExt . '-640.webp', $html);
        $this->assertStringContainsString('uploads/_opt/' . $baseNoExt . '-420.webp', $html);

        PublicUploader::delete($relative);
        $this->assertFileDoesNotExist(public_path($relative));
        $this->assertFileDoesNotExist($optPrimary);
        $this->assertFileDoesNotExist($opt640);
        $this->assertFileDoesNotExist($opt420);
    }

    public function test_uploader_auto_generates_webp_and_variants_when_gd_webp_available(): void
    {
        $profile = ImageOptimizer::profileForFolder('banners');
        $this->assertSame(1000, $profile['max']);
        $this->assertArrayHasKey(720, $profile['variants']);
        $this->assertArrayHasKey(640, $profile['variants']);
        $this->assertArrayHasKey(420, $profile['variants']);

        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            // Non-GD Windows fallback still verifies guard & deletion cleanup safely.
            $stored = PublicUploader::storeBytes('dummy', $this->tempFolder, 'png');
            $this->assertFileExists(public_path($stored));
            PublicUploader::delete($stored);
            $this->assertFileDoesNotExist(public_path($stored));

            return;
        }

        // Real 1600x900 PNG generated with GD to verify upload -> WebP + responsive variants.
        $img = imagecreatetruecolor(1600, 900);
        imagealphablending($img, false);
        imagesavealpha($img, true);
        $bg = imagecolorallocatealpha($img, 249, 115, 22, 20);
        imagefilledrectangle($img, 0, 0, 1599, 899, $bg);
        ob_start();
        imagepng($img);
        $pngBinary = ob_get_clean();
        imagedestroy($img);

        $stored = PublicUploader::storeBytes((string) $pngBinary, $this->tempFolder, 'png');
        $optPath = optimized_upload_path($stored);
        $var640 = responsive_upload_variant($stored, 640);
        $var420 = responsive_upload_variant($stored, 420);

        $this->assertStringEndsWith('.webp', $optPath);
        $this->assertNotNull($var640);
        $this->assertNotNull($var420);
        $this->assertFileExists(public_path($optPath));
        $this->assertFileExists(public_path($var640));
        $this->assertFileExists(public_path($var420));

        [$wPrimary] = getimagesize(public_path($optPath));
        [$w640] = getimagesize(public_path($var640));
        [$w420] = getimagesize(public_path($var420));
        $this->assertSame(1000, $wPrimary);
        $this->assertSame(640, $w640);
        $this->assertSame(420, $w420);

        PublicUploader::delete($stored);
        $this->assertFileDoesNotExist(public_path($optPath));
        $this->assertFileDoesNotExist(public_path($var640));
        $this->assertFileDoesNotExist(public_path($var420));
    }

    public function test_branding_logo_trims_excess_transparent_padding_when_gd_available(): void
    {
        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            $this->assertNull(logo_meta());

            return;
        }

        // 400x400 transparent square with a horizontal 240x80 opaque bar in the center.
        $img = imagecreatetruecolor(400, 400);
        imagealphablending($img, false);
        imagesavealpha($img, true);
        $clear = imagecolorallocatealpha($img, 0, 0, 0, 127);
        imagefilledrectangle($img, 0, 0, 399, 399, $clear);
        $solid = imagecolorallocatealpha($img, 241, 90, 36, 0);
        imagefilledrectangle($img, 80, 160, 319, 239, $solid);
        ob_start();
        imagepng($img);
        $pngBinary = ob_get_clean();
        imagedestroy($img);

        $stored = PublicUploader::storeBytes((string) $pngBinary, 'branding/test-' . basename($this->tempFolder), 'png');
        $optPath = optimized_upload_path($stored);
        $this->assertStringEndsWith('.webp', $optPath);

        [$w, $h] = getimagesize(public_path($optPath));
        $this->assertGreaterThan($h * 2, $w);

        PublicUploader::delete($stored);
        @rmdir(public_path('uploads/branding/test-' . basename($this->tempFolder)));
        @rmdir(public_path('uploads/_opt/branding/test-' . basename($this->tempFolder)));
    }

    public function test_branding_favicon_stays_square_when_gd_available(): void
    {
        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            $profile = ImageOptimizer::profileForFolder('branding/favicon');
            $this->assertSame(128, $profile['max']);

            return;
        }

        $img = imagecreatetruecolor(400, 400);
        imagealphablending($img, false);
        imagesavealpha($img, true);
        $clear = imagecolorallocatealpha($img, 0, 0, 0, 127);
        imagefilledrectangle($img, 0, 0, 399, 399, $clear);
        $solid = imagecolorallocatealpha($img, 241, 90, 36, 0);
        imagefilledrectangle($img, 80, 160, 319, 239, $solid);
        ob_start();
        imagepng($img);
        $pngBinary = ob_get_clean();
        imagedestroy($img);

        $stored = PublicUploader::storeBytes((string) $pngBinary, 'branding/favicon', 'png');
        $optPath = optimized_upload_path($stored);
        [$w, $h] = getimagesize(public_path($optPath));
        $this->assertSame($w, $h);
        $this->assertSame(128, $w);

        PublicUploader::delete($stored);
    }
}
