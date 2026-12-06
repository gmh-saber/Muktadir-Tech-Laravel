<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Cache;

class Category extends Model
{
    public const STOREFRONT_TREE_CACHE_KEY = 'storefront_category_tree_v1';

    protected $guarded = [];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::saved(fn () => static::forgetStorefrontCache());
        static::deleted(fn () => static::forgetStorefrontCache());
    }

    public static function forgetStorefrontCache(): void
    {
        try {
            Cache::forget(self::STOREFRONT_TREE_CACHE_KEY);
        } catch (\Throwable) {
        }
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Category::class, 'parent_id')->orderBy('position');
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function imageUrl(): string
    {
        return image_url($this->image, $this->slug);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * Build and cache active category tree + subtree product counts in 2 flat queries.
     * Prevents N+1 / correlated subquery slowdowns and filters out thousands of empty synced categories.
     *
     * @return array{roots: array<int, array>, byId: array<int, array>, descendants: array<int, array<int, int>>}
     */
    public static function storefrontIndex(): array
    {
        return Cache::remember(self::STOREFRONT_TREE_CACHE_KEY, 300, function () {
            $directCounts = Product::published()
                ->selectRaw('category_id, COUNT(*) as cnt')
                ->groupBy('category_id')
                ->pluck('cnt', 'category_id')
                ->map(fn ($v) => (int) $v)
                ->all();

            $rows = static::where('is_active', true)
                ->orderBy('position')
                ->orderBy('id')
                ->get(['id', 'name', 'slug', 'parent_id', 'icon', 'image', 'position']);

            $byId = [];
            $childrenByParent = [];
            foreach ($rows as $row) {
                $id = (int) $row->id;
                $parentId = $row->parent_id ? (int) $row->parent_id : 0;
                $byId[$id] = [
                    'id'              => $id,
                    'name'            => $row->name,
                    'slug'            => $row->slug,
                    'parent_id'       => $row->parent_id ? (int) $row->parent_id : null,
                    'icon'            => $row->icon,
                    'image'           => $row->image ? optimized_upload_path($row->image) : $row->image,
                    'position'        => (int) $row->position,
                    'direct_products' => $directCounts[$id] ?? 0,
                ];
                $childrenByParent[$parentId][] = $id;
            }

            // Compute subtree product totals & flat descendant lists with cycle guard.
            $subtreeCounts = [];
            $descendants = [];
            $visiting = [];

            $walk = function (int $id) use (&$walk, &$subtreeCounts, &$descendants, &$visiting, $byId, $childrenByParent): void {
                if (isset($subtreeCounts[$id]) || isset($visiting[$id])) {
                    return;
                }
                $visiting[$id] = true;

                $count = $byId[$id]['direct_products'] ?? 0;
                $desc = [$id];

                foreach ($childrenByParent[$id] ?? [] as $childId) {
                    $walk($childId);
                    $count += $subtreeCounts[$childId] ?? 0;
                    foreach ($descendants[$childId] ?? [$childId] as $dId) {
                        $desc[] = $dId;
                    }
                }

                unset($visiting[$id]);
                $subtreeCounts[$id] = $count;
                $descendants[$id] = array_values(array_unique($desc));
            };

            foreach (array_keys($byId) as $id) {
                $walk($id);
                $byId[$id]['products_count'] = $subtreeCounts[$id] ?? 0;
            }

            // If an intermediate parent is inactive or deleted, treat orphaned active nodes with valid roots cleanly;
            // primary roots are parent_id === null.
            $allRoots = [];
            $populatedRoots = [];
            foreach ($childrenByParent[0] ?? [] as $rootId) {
                $node = $byId[$rootId];
                $childNodes = [];
                foreach ($childrenByParent[$rootId] ?? [] as $childId) {
                    $childNode = $byId[$childId];
                    if (($childNode['products_count'] ?? 0) > 0) {
                        $childNodes[] = $childNode;
                    }
                }
                $node['children'] = $childNodes;
                $allRoots[] = $node;

                if (($node['products_count'] ?? 0) > 0) {
                    $populatedRoots[] = $node;
                }
            }

            // Fallback cleanly when store has 0 published products yet.
            $roots = $populatedRoots !== []
                ? $populatedRoots
                : array_slice($allRoots, 0, 12);

            return [
                'roots'       => $roots,
                'byId'        => $byId,
                'descendants' => $descendants,
                'childrenMap' => $childrenByParent,
            ];
        });
    }

    /**
     * Top-level active categories (with populated direct children) for storefront nav & home grid.
     *
     * @return array<int, array>
     */
    public static function storefrontNavRoots(): array
    {
        return static::storefrontIndex()['roots'];
    }

    /**
     * Populated root + active branch children for the Shop filter sidebar.
     *
     * @return array<int, array>
     */
    public static function storefrontSidebarCategories(?Category $activeCategory = null): array
    {
        $index = static::storefrontIndex();
        $roots = $index['roots'];
        $byId = $index['byId'];
        $childrenMap = $index['childrenMap'] ?? [];

        if (! $activeCategory) {
            return $roots;
        }

        // Trace active category ancestors up to its root so the active branch can show nested children.
        $activeChainIds = [];
        $cursorId = (int) $activeCategory->id;
        $guard = 0;
        while ($cursorId > 0 && $guard++ < 10) {
            $activeChainIds[$cursorId] = true;
            $parentId = $byId[$cursorId]['parent_id'] ?? null;
            if (! $parentId && $cursorId === (int) $activeCategory->id && $activeCategory->parent_id) {
                $parentId = (int) $activeCategory->parent_id;
            }
            $cursorId = $parentId ? (int) $parentId : 0;
        }

        $rootIds = array_column($roots, 'id');
        $attachActiveBranch = function (array $node) use (&$attachActiveBranch, $activeChainIds, $childrenMap, $byId, $activeCategory): array {
            $nodeId = (int) $node['id'];
            if (! isset($activeChainIds[$nodeId])) {
                return $node;
            }
            $node['is_active_branch'] = true;
            $kids = [];
            foreach ($childrenMap[$nodeId] ?? [] as $childId) {
                $child = $byId[$childId] ?? null;
                if (! $child) {
                    continue;
                }
                if (($child['products_count'] ?? 0) > 0 || isset($activeChainIds[$childId]) || $childId === (int) $activeCategory->id) {
                    $kids[] = $attachActiveBranch($child);
                }
            }
            $node['children'] = $kids;

            return $node;
        };

        foreach ($roots as $idx => $root) {
            if (isset($activeChainIds[$root['id']])) {
                $roots[$idx] = $attachActiveBranch($root);
            }
        }

        // If the active category itself has 0 products and sits outside populated roots, append it so user sees selection.
        $activeInTree = false;
        foreach ($roots as $r) {
            if (isset($activeChainIds[$r['id']])) {
                $activeInTree = true;
                break;
            }
        }
        if (! $activeInTree && $activeCategory->is_active && ! in_array((int) $activeCategory->id, $rootIds, true)) {
            $roots[] = [
                'id'             => (int) $activeCategory->id,
                'name'           => $activeCategory->name,
                'slug'           => $activeCategory->slug,
                'parent_id'      => $activeCategory->parent_id ? (int) $activeCategory->parent_id : null,
                'icon'           => $activeCategory->icon,
                'image'          => $activeCategory->image,
                'products_count' => $byId[(int) $activeCategory->id]['products_count'] ?? 0,
                'children'       => [],
            ];
        }

        return $roots;
    }

    /**
     * All category IDs inside this category's active subtree (including self).
     *
     * @return array<int, int>
     */
    public function selfAndDescendantIds(): array
    {
        $index = static::storefrontIndex();
        $ids = $index['descendants'][(int) $this->id] ?? [(int) $this->id];

        if (! in_array((int) $this->id, $ids, true)) {
            array_unshift($ids, (int) $this->id);
        }

        return $ids;
    }
}
