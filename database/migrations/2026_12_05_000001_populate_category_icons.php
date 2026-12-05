<?php

use App\Support\CategoryIconResolver;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        CategoryIconResolver::backfillMissing(false);
    }

    public function down(): void
    {
        // Preserve administrator-customized or auto-populated icons on rollback.
    }
};
