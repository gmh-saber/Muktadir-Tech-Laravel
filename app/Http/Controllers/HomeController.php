<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Banner;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Feature;
use App\Models\Product;

class HomeController extends Controller
{
    private const CARD_COLUMNS = [
        'id',
        'category_id',
        'brand_id',
        'name',
        'slug',
        'brand',
        'regular_price',
        'sale_price',
        'stock_quantity',
        'rating',
        'reviews_count',
        'is_featured',
        'is_new_arrival',
        'is_best_seller',
        'is_flash_sale',
        'is_free_shipping',
    ];

    public function index()
    {
        $withImages = fn ($q) => $q
            ->select(self::CARD_COLUMNS)
            ->published()
            ->with([
                'images:id,product_id,path,is_primary,position',
                'category:id,name,slug',
            ])
            ->withExists('variants');

        $categories = Category::storefrontNavRoots();

        $banners = fn (string $placement) => Banner::active()
            ->placement($placement)
            ->orderBy('position')
            ->orderBy('id');

        $getSectionProducts = function (string $flagColumn) use ($withImages) {
            $flagged = Product::query()->tap($withImages)->where($flagColumn, true)->latest()->take(5)->get();
            if ($flagged->count() < 5) {
                $needed = 5 - $flagged->count();
                $more = Product::query()
                    ->tap($withImages)
                    ->whereNotIn('id', $flagged->pluck('id'))
                    ->latest()
                    ->take($needed)
                    ->get();
                $flagged = $flagged->concat($more);
            }
            return $flagged;
        };

        $mapBanner = static function (?Banner $banner, ?int $desktopMaxWidth = null): ?Banner {
            if ($banner && $banner->image) {
                $raw = $banner->image;
                $optimized = optimized_upload_path($raw);
                if ($desktopMaxWidth !== null) {
                    $sized = responsive_upload_variant($raw, $desktopMaxWidth);
                    $banner->setAttribute('image', $sized ?: $optimized);
                } else {
                    $banner->setAttribute('image', $optimized);
                }
                $mobileVariant = responsive_upload_variant($raw, 720);
                $mobileWidth = 720;
                if (! $mobileVariant) {
                    $mobileVariant = responsive_upload_variant($raw, 640);
                    $mobileWidth = 640;
                }
                if ($mobileVariant) {
                    $banner->setAttribute('mobile_image', $mobileVariant);
                    $banner->setAttribute('mobile_image_width', $mobileWidth);
                }
            }

            return $banner;
        };

        $mapProducts = static function ($products) {
            return $products->each(static function ($product): void {
                if (! $product->relationLoaded('images')) {
                    return;
                }
                $product->images->each(static function ($img): void {
                    $raw = $img->path ?? '';
                    if ($raw !== '' && ! str_starts_with($raw, 'http://') && ! str_starts_with($raw, 'https://')) {
                        $img->setAttribute('path', optimized_upload_path($raw));
                        if ($v400 = responsive_upload_variant($raw, 400)) {
                            $img->setAttribute('opt_400', $v400);
                        }
                        if ($v250 = responsive_upload_variant($raw, 250)) {
                            $img->setAttribute('opt_250', $v250);
                        }
                    }
                });
            });
        };

        $heroBanners = $banners('hero')->get()->map(fn (Banner $b) => $mapBanner($b));
        $heroSideBanner = $mapBanner($banners('hero_side')->first(), 420);
        $middleBanners = $banners('middle')->get()->map(fn (Banner $b) => $mapBanner($b));

        return Inertia::render('Storefront/Home', [
            'heroBanners'     => $heroBanners,
            'heroSideBanner'  => $heroSideBanner,
            'middleBanners'   => $middleBanners,
            'features'        => Feature::where('is_active', true)->orderBy('position')->get(),
            'featuredCategories' => $categories,
            'coupons'         => Coupon::query()
                ->where('is_active', true)
                ->orderByDesc('created_at')
                ->get()
                ->filter(fn (Coupon $c) => $c->isCurrentlyActive())
                ->values()
                ->take(4),
            'flashProducts'   => $mapProducts(Product::query()->tap($withImages)->where('is_flash_sale', true)->orderBy('flash_sale_position')->orderBy('id')->get()),
            'trending'        => $mapProducts($getSectionProducts('is_featured')),
            'bestSellers'     => $mapProducts($getSectionProducts('is_best_seller')),
            'newArrivals'     => $mapProducts($getSectionProducts('is_new_arrival')),
        ]);
    }
}
