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
            $table->string('state')->nullable()->after('city');
            $table->string('pincode')->nullable()->after('state');
            $table->decimal('latitude', 10, 8)->nullable()->after('pincode');
            $table->decimal('longitude', 11, 8)->nullable()->after('latitude');
            
            $table->json('configurations')->nullable();
            $table->json('highlights')->nullable();
            $table->json('amenities')->nullable();
            $table->json('specifications')->nullable();
            $table->json('location_advantages')->nullable();
            $table->json('construction_updates')->nullable();
            $table->json('faqs')->nullable();
            $table->json('developer_info')->nullable();
            $table->json('seo')->nullable();
            $table->json('lead_settings')->nullable();
        });

        Schema::table('property_images', function (Blueprint $table) {
            $table->string('category')->default('general')->after('property_id')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('property_images', function (Blueprint $table) {
            $table->dropColumn('category');
        });

        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn([
                'state', 'pincode', 'latitude', 'longitude',
                'configurations', 'highlights', 'amenities', 
                'specifications', 'location_advantages', 
                'construction_updates', 'faqs', 'developer_info', 
                'seo', 'lead_settings'
            ]);
        });
    }
};
