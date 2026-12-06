<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Support\ImageOptimizer;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;

class OptimizeUploads extends Command
{
    protected $signature = 'images:optimize {--force : Re-encode all images even if WebP derivatives are already up to date}';

    protected $description = 'Convert uploaded raster images under public/uploads into WebP and responsive variants';

    public function handle(): int
    {
        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            $this->warn('PHP GD WebP support is unavailable; nothing converted.');

            return self::SUCCESS;
        }

        $stats = ImageOptimizer::optimizeAllExisting((bool) $this->option('force'));
        Cache::forget(Category::STOREFRONT_TREE_CACHE_KEY);

        $this->info("Scanned {$stats['scanned']} file(s): {$stats['optimized']} optimized, {$stats['skipped']} already up to date.");

        return self::SUCCESS;
    }
}
