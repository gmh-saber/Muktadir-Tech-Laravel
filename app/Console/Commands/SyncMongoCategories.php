<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Support\CategoryIconResolver;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class SyncMongoCategories extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sync:mongo-categories {--url=https://muktadirtech.vercel.app/api/v1/categories}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Fetch categories from the MongoDB API and sync them (including parent hierarchy) into the local database.';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $url = (string) $this->option('url');
        $this->info('Fetching categories from API...');

        try {
            $response = Http::timeout(20)->withoutVerifying()->get($url);
        } catch (\Throwable $e) {
            $this->error('Failed to connect to categories API: ' . $e->getMessage());

            return Command::FAILURE;
        }

        if (! $response->successful()) {
            $this->error('Failed to fetch categories from the API (HTTP ' . $response->status() . ').');

            return Command::FAILURE;
        }

        $data = $response->json();

        if (! is_array($data) || empty($data['success']) || ! isset($data['data']['categories']) || ! is_array($data['data']['categories'])) {
            $this->error('Invalid API response format.');

            return Command::FAILURE;
        }

        $mongoCategories = $data['data']['categories'];
        $this->info('Found ' . count($mongoCategories) . ' categories. Starting sync...');

        $idMapping = []; // Format: [ 'mongo_id' => local_id ]
        $existingByName = [];
        foreach (Category::all(['id', 'name']) as $existing) {
            $existingByName[strtolower(trim($existing->name))] = $existing;
        }

        // Pass 1: Upsert categories cleanly without clobbering existing slugs, map Mongo _id -> local id.
        $bar = $this->output->createProgressBar(count($mongoCategories));
        $bar->start();

        foreach ($mongoCategories as $mongoCat) {
            $name = trim((string) ($mongoCat['name'] ?? ''));
            $mongoId = (string) ($mongoCat['_id'] ?? '');
            if ($name === '' || $mongoId === '') {
                $bar->advance();
                continue;
            }

            $key = strtolower($name);
            $localCategory = $existingByName[$key] ?? null;

            if (! $localCategory) {
                $baseSlug = Str::limit(Str::slug($name) ?: Str::random(8), 100, '');
                $slug = $baseSlug;
                $counter = 1;
                while (Category::where('slug', $slug)->exists()) {
                    $slug = $baseSlug . '-' . $counter++;
                }

                $localCategory = Category::create([
                    'name'      => $name,
                    'slug'      => $slug,
                    'is_active' => array_key_exists('isActive', $mongoCat) ? (bool) $mongoCat['isActive'] : true,
                    'position'  => isset($mongoCat['position']) && is_numeric($mongoCat['position'])
                        ? max(0, (int) $mongoCat['position'])
                        : 0,
                ]);
                $existingByName[$key] = $localCategory;
            }

            $idMapping[$mongoId] = $localCategory->id;
            $bar->advance();
        }
        $bar->finish();
        $this->newLine();

        $this->info('Pass 1 completed. Setting up parent relationships...');

        // Pass 2: Assign parent_id relationships based on Mongo parentId mapping.
        $bar = $this->output->createProgressBar(count($mongoCategories));
        $bar->start();

        foreach ($mongoCategories as $mongoCat) {
            $mongoId = (string) ($mongoCat['_id'] ?? '');
            $parentMongoId = (string) ($mongoCat['parentId'] ?? '');

            if ($mongoId !== '' && $parentMongoId !== '' && isset($idMapping[$mongoId], $idMapping[$parentMongoId])) {
                $localId = $idMapping[$mongoId];
                $localParentId = $idMapping[$parentMongoId];

                if ($localId !== $localParentId) {
                    Category::where('id', $localId)->update([
                        'parent_id' => $localParentId,
                    ]);
                }
            }
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();

        $filled = CategoryIconResolver::backfillMissing(false);
        if ($filled > 0) {
            $this->info("Assigned emoji icons to {$filled} categories.");
        }

        Category::forgetStorefrontCache();
        $this->info('Successfully synchronized all categories!');

        return Command::SUCCESS;
    }
}
