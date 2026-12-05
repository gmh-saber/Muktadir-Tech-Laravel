<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (! Schema::hasColumn('orders', 'is_fraud_flagged')) {
                $table->boolean('is_fraud_flagged')->default(false)->after('device_hash');
            }
            if (! Schema::hasColumn('orders', 'fraud_flag_reason')) {
                $table->string('fraud_flag_reason')->nullable()->after('is_fraud_flagged');
            }
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $cols = array_values(array_filter([
                Schema::hasColumn('orders', 'is_fraud_flagged') ? 'is_fraud_flagged' : null,
                Schema::hasColumn('orders', 'fraud_flag_reason') ? 'fraud_flag_reason' : null,
            ]));
            if ($cols !== []) {
                $table->dropColumn($cols);
            }
        });
    }
};
