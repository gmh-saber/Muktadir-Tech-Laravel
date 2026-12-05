<?php

namespace App\Console\Commands;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class SyncMongoProducts extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sync:mongo-products {--url=https://muktadirtech.vercel.app/api/v1/products}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Seed products from the external MongoDB API and map categories and brands.';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $url = (string) $this->option('url');
        $this->info('Starting product sync...');

        $page = 1;
        $totalPages = 1;

        // Preload lookup tables keyed case-insensitively to avoid duplicate queries/rows.
        $categoriesByLowerName = [];
        foreach (Category::all(['id', 'name']) as $cat) {
            $categoriesByLowerName[strtolower(trim($cat->name))] = $cat->id;
        }

        $brandsByLowerName = [];
        foreach (Brand::all(['id', 'name']) as $brand) {
            $brandsByLowerName[strtolower(trim($brand->name))] = $brand;
        }

        do {
            $this->info("Fetching page {$page} of {$totalPages}...");

            try {
                $response = Http::timeout(25)->withoutVerifying()->get($url, [
                    'page'  => $page,
                    'limit' => 50,
                ]);
            } catch (\Throwable $e) {
                $this->error("Failed to connect on page {$page}: " . $e->getMessage());

                return Command::FAILURE;
            }

            if (! $response->successful()) {
                $this->error("Failed to fetch products on page {$page} (HTTP " . $response->status() . ').');
                break;
            }

            $data = $response->json();

            if (! is_array($data) || empty($data['success']) || empty($data['data']['products']) || ! is_array($data['data']['products'])) {
                $this->warn("No products found on page {$page}.");
                break;
            }

            if ($page === 1 && ! empty($data['data']['pagination']['pages'])) {
                $totalPages = max(1, (int) $data['data']['pagination']['pages']);
            }

            foreach ($data['data']['products'] as $apiProduct) {
                $categoryId = $this->resolveLeafCategoryId((string) ($apiProduct['category'] ?? ''), $categoriesByLowerName);
                if (! $categoryId) {
                    $this->warn('Skipping product [' . ($apiProduct['name'] ?? 'unknown') . '] due to empty category string.');
                    continue;
                }

                $name = trim((string) ($apiProduct['name'] ?? 'Unnamed Product'));
                $slug = trim((string) ($apiProduct['slug'] ?? '')) ?: Str::slug($name);
                if ($slug === '') {
                    continue;
                }

                $sku = ! empty($apiProduct['darazItemId'])
                    ? (string) $apiProduct['darazItemId']
                    : (! empty($apiProduct['_id']) ? (string) $apiProduct['_id'] : Str::random(10));

                $brandName = trim((string) ($apiProduct['brand'] ?? ''));
                $brandModel = $this->resolveBrand($brandName, $brandsByLowerName);

                $product = Product::updateOrCreate(
                    ['slug' => $slug],
                    [
                        'name'           => $name,
                        'sku'            => $sku,
                        'category_id'    => $categoryId,
                        'brand_id'       => $brandModel?->id,
                        'brand'          => $brandModel?->name ?? ($brandName !== '' ? $brandName : 'No Brand'),
                        'description'    => $apiProduct['description'] ?? null,
                        'regular_price'  => $apiProduct['price'] ?? 0,
                        'sale_price'     => ! empty($apiProduct['specialPrice']) ? $apiProduct['specialPrice'] : null,
                        'stock_quantity' => $apiProduct['stock'] ?? 0,
                        'is_published'   => ! empty($apiProduct['isActive']),
                        'rating'         => $apiProduct['rating'] ?? 0,
                        'reviews_count'  => $apiProduct['reviewCount'] ?? 0,
                    ]
                );

                $images = [];
                if (! empty($apiProduct['image'])) {
                    $images[] = $apiProduct['image'];
                }
                if (! empty($apiProduct['images']) && is_array($apiProduct['images'])) {
                    $images = array_merge($images, $apiProduct['images']);
                }
                $images = array_values(array_unique(array_filter($images, fn ($u) => is_string($u) && trim($u) !== '')));

                if ($images !== []) {
                    $product->images()->delete();

                    foreach ($images as $index => $imageUrl) {
                        ProductImage::create([
                            'product_id' => $product->id,
                            'path'       => trim($imageUrl),
                            'alt'        => $product->name,
                            'is_primary' => $index === 0,
                            'position'   => $index,
                        ]);
                    }
                }
            }

            $page++;
            unset($data, $response);
            gc_collect_cycles();
        } while ($page <= $totalPages);

        Category::forgetStorefrontCache();
        $this->info('Product sync completed successfully!');

        return Command::SUCCESS;
    }

    /**
     * Resolve "Parent > Child" category string to leaf category ID, creating it with a unique slug if absent.
     *
     * @param array<string, int> $categoriesByLowerName
     */
    private function resolveLeafCategoryId(string $rawCategory, array &$categoriesByLowerName): ?int
    {
        if (trim($rawCategory) === '') {
            return null;
        }

        $parts = explode('>', $rawCategory);
        $leafName = trim((string) end($parts));
        if ($leafName === '') {
            return null;
        }

        $key = strtolower($leafName);
        if (isset($categoriesByLowerName[$key])) {
            return $categoriesByLowerName[$key];
        }

        $baseSlug = Str::limit(Str::slug($leafName) ?: 'category', 100, '');
        $slug = $baseSlug;
        $counter = 1;
        while (Category::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $counter++;
        }

        $newCat = Category::create([
            'name'      => $leafName,
            'slug'      => $slug,
            'is_active' => true,
        ]);

        return $categoriesByLowerName[$key] = $newCat->id;
    }

    /**
     * Resolve/create Brand record when a real brand name is provided (ignoring placeholder "No Brand").
     *
     * @param array<string, Brand> $brandsByLowerName
     */
    private function resolveBrand(string $brandName, array &$brandsByLowerName): ?Brand
    {
        if ($brandName === '' || strcasecmp($brandName, 'No Brand') === 0) {
            return null;
        }

        $key = strtolower($brandName);
        if (isset($brandsByLowerName[$key])) {
            return $brandsByLowerName[$key];
        }

        $brand = Brand::create([
            'name'      => $brandName,
            'slug'      => Brand::generateUniqueSlug($brandName),
            'is_active' => true,
        ]);

        return $brandsByLowerName[$key] = $brand;
    }
}
