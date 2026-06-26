<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Property extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'listing_type',
        'city',
        'locality',
        'address',
        'state',
        'pincode',
        'latitude',
        'longitude',
        'location_description',
        'map_image_url',
        'map_url',
        'brochure_path',
        'price',
        'price_label',
        'rent_amount',
        'security_deposit',
        'maintenance_charges',
        'available_from',
        'rental_details',
        'resale_details',
        'configuration',
        'area_sqft',
        'possession_date',
        'rera_number',
        'featured',
        'status',
        'description',
        'configurations',
        'highlights',
        'offers',
        'amenities',
        'specifications',
        'location_advantages',
        'construction_updates',
        'faqs',
        'developer_info',
        'seo',
        'lead_settings',
    ];

    protected $casts = [
        'featured' => 'boolean',
        'possession_date' => 'date',
        'available_from' => 'date',
        'price' => 'decimal:2',
        'rent_amount' => 'decimal:2',
        'security_deposit' => 'decimal:2',
        'maintenance_charges' => 'decimal:2',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'configurations' => 'array',
        'highlights' => 'array',
        'offers' => 'array',
        'amenities' => 'array',
        'specifications' => 'array',
        'location_advantages' => 'array',
        'construction_updates' => 'array',
        'faqs' => 'array',
        'developer_info' => 'array',
        'seo' => 'array',
        'lead_settings' => 'array',
        'rental_details' => 'array',
        'resale_details' => 'array',
    ];

    public function scopeRentals($query)
    {
        return $query->where('listing_type', 'rent');
    }

    public function scopeNewProjects($query)
    {
        return $query->where('listing_type', 'new_project');
    }

    public function scopeResales($query)
    {
        return $query->where('listing_type', 'resale');
    }

    public function images(): HasMany
    {
        return $this->hasMany(PropertyImage::class);
    }

    public function inquiries(): HasMany
    {
        return $this->hasMany(Inquiry::class);
    }
}
