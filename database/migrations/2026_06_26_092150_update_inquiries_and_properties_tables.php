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
        Schema::table('inquiries', function (Blueprint $table) {
            $table->string('type')->default('general')->after('message'); // general, site_visit, brochure
            $table->string('status')->default('new')->after('type'); // new, contacted, hot, lost, closed
            $table->dateTime('visit_date')->nullable()->after('status');
        });

        Schema::table('properties', function (Blueprint $table) {
            $table->string('brochure_path')->nullable()->after('map_url');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('inquiries', function (Blueprint $table) {
            $table->dropColumn(['type', 'status', 'visit_date']);
        });

        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn('brochure_path');
        });
    }
};
