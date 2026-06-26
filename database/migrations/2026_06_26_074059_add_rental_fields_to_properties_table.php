<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->string('listing_type')->default('sale')->after('category');
            $table->decimal('rent_amount', 12, 2)->nullable()->after('price_label');
            $table->decimal('security_deposit', 12, 2)->nullable()->after('rent_amount');
            $table->decimal('maintenance_charges', 12, 2)->nullable()->after('security_deposit');
            $table->date('available_from')->nullable()->after('possession_date');
            $table->json('rental_details')->nullable()->after('lead_settings');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn([
                'listing_type',
                'rent_amount',
                'security_deposit',
                'maintenance_charges',
                'available_from',
                'rental_details',
            ]);
        });
    }
};
