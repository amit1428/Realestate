<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category')->index();
            $table->string('city');
            $table->string('locality');
            $table->string('address')->nullable();
            $table->decimal('price', 14, 2)->nullable();
            $table->string('price_label')->nullable();
            $table->string('configuration')->nullable();
            $table->unsignedInteger('area_sqft')->nullable();
            $table->date('possession_date')->nullable();
            $table->string('rera_number')->nullable();
            $table->boolean('featured')->default(false)->index();
            $table->string('status')->default('draft')->index();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
