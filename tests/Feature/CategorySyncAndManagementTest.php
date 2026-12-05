<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use App\Support\CategoryIconResolver;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class CategorySyncAndManagementTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['role' => 'admin']);
    }

    #[Test]
    public function sync_mongo_categories_imports_hierarchy_idempotently(): void
    {
        Category::create([
            'name'      => 'Electronics',
            'slug'      => 'electronics',
            'is_active' => true,
            'position'  => 1,
        ]);

        Http::fake([
            'muktadirtech.vercel.app/api/v1/categories*' => Http::response([
                'success' => true,
                'data'    => [
                    'categories' => [
                        ['_id' => 'm_root', 'name' => 'electronics', 'parentId' => null],
                        ['_id' => 'm_child', 'name' => 'Smart Watches', 'parentId' => 'm_root'],
                        ['_id' => 'm_self', 'name' => 'Gadgets', 'parentId' => 'm_self'],
                    ],
                ],
            ], 200),
        ]);

        $this->artisan('sync:mongo-categories')->assertExitCode(0);

        $this->assertDatabaseCount('categories', 3);

        $root = Category::where('slug', 'electronics')->firstOrFail();
        $child = Category::where('name', 'Smart Watches')->firstOrFail();
        $self = Category::where('name', 'Gadgets')->firstOrFail();

        $this->assertSame($root->id, $child->parent_id);
        $this->assertNull($self->parent_id);
        $this->assertSame('⌚', $child->icon);
        $this->assertSame('💻', $root->icon);
    }

    #[Test]
    public function sync_mongo_products_resolves_leaf_category_and_v10_brand_relation(): void
    {
        $root = Category::create(['name' => 'Electronics', 'slug' => 'electronics', 'is_active' => true]);
        $audio = Category::create(['name' => 'Audio', 'slug' => 'audio', 'parent_id' => $root->id, 'is_active' => true]);

        Http::fake([
            'muktadirtech.vercel.app/api/v1/products*' => Http::response([
                'success' => true,
                'data'    => [
                    'pagination' => ['pages' => 1],
                    'products'   => [
                        [
                            '_id'          => 'p_1',
                            'name'         => 'Sony WH-1000XM5',
                            'slug'         => 'sony-wh-1000xm5',
                            'darazItemId'  => 'DZ-1005',
                            'category'     => 'Electronics > Audio',
                            'brand'        => 'Sony',
                            'price'        => 38000,
                            'specialPrice' => 35500,
                            'stock'        => 12,
                            'isActive'     => true,
                            'rating'       => 4.9,
                            'reviewCount'  => 18,
                            'image'        => 'https://cdn.example.com/main.jpg',
                            'images'       => ['https://cdn.example.com/main.jpg', 'https://cdn.example.com/side.jpg'],
                        ],
                    ],
                ],
            ], 200),
        ]);

        $this->artisan('sync:mongo-products')->assertExitCode(0);

        $product = Product::where('slug', 'sony-wh-1000xm5')->firstOrFail();
        $brand = Brand::where('name', 'Sony')->firstOrFail();

        $this->assertSame($audio->id, $product->category_id);
        $this->assertSame($brand->id, $product->brand_id);
        $this->assertSame('Sony', $product->brand);
        $this->assertSame('DZ-1005', $product->sku);
        $this->assertCount(2, $product->images);
    }

    #[Test]
    public function admin_categories_supports_search_parent_status_filtering_sorting_and_toggle(): void
    {
        $rootA = Category::create(['name' => 'Beta Root', 'slug' => 'beta-root', 'position' => 2, 'is_active' => true]);
        $rootB = Category::create(['name' => 'Alpha Root', 'slug' => 'alpha-root', 'position' => 1, 'is_active' => false]);
        $child = Category::create(['name' => 'Gaming Mouse', 'slug' => 'gaming-mouse', 'parent_id' => $rootA->id, 'position' => 3, 'is_active' => true]);

        Product::create([
            'category_id'    => $child->id,
            'name'           => 'Pro Mouse',
            'slug'           => 'pro-mouse',
            'regular_price'  => 1500,
            'stock_quantity' => 5,
            'is_published'   => true,
        ]);

        $admin = $this->admin();

        // Default position sort + paginated structure
        $this->actingAs($admin)
            ->get('/admin/categories?sort=name_asc')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Categories/Index')
                ->has('categories.data', 3)
                ->where('categories.data.0.name', 'Alpha Root')
                ->where('filters.sort', 'name_asc')
                ->has('parents', 2)
            );

        // Search + parent filter + status filter + products_desc sort
        $this->actingAs($admin)
            ->get('/admin/categories?search=mouse&parent_id=' . $rootA->id . '&status=active&sort=products_desc')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('categories.data', 1)
                ->where('categories.data.0.id', $child->id)
                ->where('categories.data.0.products_count', 1)
            );

        // Root-only filter
        $this->actingAs($admin)
            ->get('/admin/categories?parent_id=root')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('categories.data', 2)
            );

        // Inline toggle endpoint
        $this->actingAs($admin)
            ->post('/admin/categories/' . $rootB->id . '/toggle')
            ->assertRedirect();

        $this->assertTrue((bool) $rootB->fresh()->is_active);
    }

    #[Test]
    public function category_icons_are_backfilled_and_inferred_when_missing(): void
    {
        $laptops = Category::create([
            'name' => 'Computers & Laptops',
            'slug' => 'computers-laptops',
            'is_active' => true,
        ]);
        $custom = Category::create([
            'name' => 'Audio',
            'slug' => 'audio',
            'is_active' => true,
            'icon' => '🎶',
        ]);
        $unmatchedChild = Category::create([
            'name' => 'Basic Series',
            'slug' => 'basic-series',
            'parent_id' => $laptops->id,
            'is_active' => true,
        ]);

        $updated = CategoryIconResolver::backfillMissing(false);

        $this->assertSame(2, $updated);
        $this->assertSame('💻', $laptops->fresh()->icon);
        $this->assertSame('🎶', $custom->fresh()->icon);
        $this->assertSame('💻', $unmatchedChild->fresh()->icon);

        $admin = $this->admin();
        $this->actingAs($admin)
            ->post('/admin/categories', [
                'name' => 'Coffee & Tea',
                'is_active' => '1',
            ])
            ->assertRedirect(route('admin.categories.index'));

        $coffee = Category::where('slug', 'coffee-tea')->firstOrFail();
        $this->assertSame('☕', $coffee->icon);
    }
}
