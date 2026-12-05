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
    public function index()
    {
        $withImages = fn ($q) => $q->published()->with('images', 'category')->withExists('variants');

        $categories = Category::storefrontNavRoots();

        $banners = fn (string $placement) => Banner::active()
            ->placement($placement)
            ->orderBy('position')
            ->orderBy('id');

        $getSectionProducts = function (string $flagColumn) use ($withImages) {
            $flagged = Product::query()->tap($withImages)->where($flagColumn, true)->latest()->take(10)->get();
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

        $mapBanner = static function (?Banner $banner): ?Banner {
            if ($banner && $banner->image) {
                $banner->setAttribute('image', optimized_upload_path($banner->image));
            }

            return $banner;
        };

        $heroBanners = $banners('hero')->get()->map($mapBanner);
        $heroSideBanner = $mapBanner($banners('hero_side')->first());
        $middleBanners = $banners('middle')->get()->map($mapBanner);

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
            'flashProducts'   => Product::query()->tap($withImages)->where('is_flash_sale', true)->orderBy('flash_sale_position')->orderBy('id')->get(),
            'trending'        => $getSectionProducts('is_featured'),
            'bestSellers'     => $getSectionProducts('is_best_seller'),
            'newArrivals'     => $getSectionProducts('is_new_arrival'),
        ]);
    }
}
