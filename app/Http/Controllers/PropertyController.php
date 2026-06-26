<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PropertyController extends Controller
{
    public function index(Request $request, ?string $category = null)
    {
        $category = $category ?: $request->string('category')->toString();
        $q = $request->string('q')->toString();
        $location = $request->string('location')->toString();
        $configuration = $request->string('configuration')->toString();
        $minPrice = $request->input('min_price');
        $maxPrice = $request->input('max_price');
        $sort = $request->string('sort', 'featured')->toString();

        $query = Property::query()
            ->newProjects()
            ->where('status', 'published')
            ->whereDate('possession_date', '>', now())
            ->with(['images' => function ($q) {
                $q->orderByDesc('is_cover')->orderBy('sort_order');
            }]);

        if ($category !== '') {
            $query->where('category', $category);
        }

        if ($q !== '') {
            $query->where(function ($sub) use ($q) {
                $sub->where('title', 'like', "%{$q}%")
                    ->orWhere('locality', 'like', "%{$q}%")
                    ->orWhere('city', 'like', "%{$q}%");
            });
        }

        if ($location !== '') {
            $query->where(function ($sub) use ($location) {
                $sub->where('city', $location)
                    ->orWhere('locality', $location);
            });
        }

        if ($configuration !== '') {
            $query->where('configuration', 'like', "%{$configuration}%");
        }
        
        if (is_numeric($minPrice)) {
            $query->where('price', '>=', $minPrice);
        }
        
        if (is_numeric($maxPrice)) {
            $query->where('price', '<=', $maxPrice);
        }

        // Handle Sorting
        if ($sort === 'price_asc') {
            $query->orderBy('price', 'asc');
        } elseif ($sort === 'price_desc') {
            $query->orderBy('price', 'desc');
        } elseif ($sort === 'newest') {
            $query->orderByDesc('id');
        } else {
            $query->orderByDesc('featured')->orderByDesc('id');
        }

        $properties = $query
            ->paginate(12)
            ->through(fn (Property $p) => $this->toCard($p))
            ->withQueryString();
        
        $publishedProperties = Property::newProjects()->where('status', 'published')->whereDate('possession_date', '>', now());
        
        $cities = (clone $publishedProperties)->pluck('city')->filter()->unique();
        $localities = (clone $publishedProperties)->pluck('locality')->filter()->unique();
        
        $locations = collect(['All Locations'])
            ->merge($cities)
            ->merge($localities)
            ->unique()
            ->values();

        $configurations = collect(['All Configurations'])
            ->merge((clone $publishedProperties)->pluck('configuration')->filter()->unique())
            ->values();

        return Inertia::render('Properties/Index', [
            'filters' => [
                'category' => $category !== '' ? $category : null,
                'q' => $q !== '' ? $q : null,
                'location' => $location !== '' ? $location : null,
                'configuration' => $configuration !== '' ? $configuration : null,
            ],
            'locations' => $locations,
            'configurations' => $configurations,
            'properties' => $properties,
        ]);
    }

    public function rentIndex(Request $request)
    {
        $q = $request->string('q')->toString();
        $location = $request->string('location')->toString();
        $configuration = $request->string('configuration')->toString();
        $category = $request->string('category')->toString();

        $query = Property::query()
            ->rentals()
            ->where('status', 'published')
            ->with(['images' => function ($q) {
                $q->orderByDesc('is_cover')->orderBy('sort_order');
            }]);

        if ($q !== '') {
            $query->where(function ($sub) use ($q) {
                $sub->where('title', 'like', "%{$q}%")
                    ->orWhere('locality', 'like', "%{$q}%")
                    ->orWhere('city', 'like', "%{$q}%");
            });
        }

        if ($category !== '') {
            $query->where('category', $category);
        }

        if ($location !== '') {
            $query->where(function ($sub) use ($location) {
                $sub->where('city', $location)
                    ->orWhere('locality', $location);
            });
        }

        if ($configuration !== '') {
            $query->where('configuration', 'like', "%{$configuration}%");
        }

        $properties = $query
            ->orderByDesc('featured')
            ->orderByDesc('id')
            ->paginate(12)
            ->through(fn (Property $p) => $this->toCard($p))
            ->withQueryString();

        $publishedRentals = Property::rentals()->where('status', 'published');
        
        $cities = (clone $publishedRentals)->pluck('city')->filter()->unique();
        $localities = (clone $publishedRentals)->pluck('locality')->filter()->unique();
        
        $locations = collect(['All Locations'])
            ->merge($cities)
            ->merge($localities)
            ->unique()
            ->values();

        $configurations = collect(['All Configurations'])
            ->merge((clone $publishedRentals)->pluck('configuration')->filter()->unique())
            ->values();

        return Inertia::render('Properties/RentIndex', [
            'filters' => [
                'q' => $q !== '' ? $q : null,
                'location' => $location !== '' ? $location : null,
                'configuration' => $configuration !== '' ? $configuration : null,
                'category' => $category !== '' ? $category : null,
            ],
            'locations' => $locations,
            'configurations' => $configurations,
            'properties' => $properties,
        ]);
    }

    public function resaleIndex(Request $request)
    {
        $q = $request->string('q')->toString();
        $location = $request->string('location')->toString();
        $configuration = $request->string('configuration')->toString();
        $propertyAge = $request->string('property_age')->toString();

        $query = Property::query()
            ->resales()
            ->where('status', 'published')
            ->with(['images' => function ($q) {
                $q->orderByDesc('is_cover')->orderBy('sort_order');
            }]);

        if ($q !== '') {
            $query->where(function ($sub) use ($q) {
                $sub->where('title', 'like', "%{$q}%")
                    ->orWhere('locality', 'like', "%{$q}%")
                    ->orWhere('city', 'like', "%{$q}%");
            });
        }

        if ($location !== '') {
            $query->where(function ($sub) use ($location) {
                $sub->where('city', $location)
                    ->orWhere('locality', $location);
            });
        }

        if ($configuration !== '') {
            $query->where('configuration', 'like', "%{$configuration}%");
        }

        if ($propertyAge !== '') {
            $query->where('resale_details->property_age', $propertyAge);
        }

        $properties = $query
            ->orderByDesc('featured')
            ->orderByDesc('id')
            ->paginate(12)
            ->through(fn (Property $p) => $this->toCard($p))
            ->withQueryString();

        $publishedResales = Property::resales()->where('status', 'published');
        
        $cities = (clone $publishedResales)->pluck('city')->filter()->unique();
        $localities = (clone $publishedResales)->pluck('locality')->filter()->unique();
        
        $locations = collect(['All Locations'])
            ->merge($cities)
            ->merge($localities)
            ->unique()
            ->values();

        $configurations = collect(['All Configurations'])
            ->merge((clone $publishedResales)->pluck('configuration')->filter()->unique())
            ->values();

        return Inertia::render('Properties/ResaleIndex', [
            'filters' => [
                'q' => $q !== '' ? $q : null,
                'location' => $location !== '' ? $location : null,
                'configuration' => $configuration !== '' ? $configuration : null,
                'property_age' => $propertyAge !== '' ? $propertyAge : null,
            ],
            'locations' => $locations,
            'configurations' => $configurations,
            'properties' => $properties,
        ]);
    }

    public function show(string $slug)
    {
        $property = Property::query()
            ->where('status', 'published')
            ->where('slug', $slug)
            ->with(['images' => function ($q) {
                $q->orderByDesc('is_cover')->orderBy('sort_order');
            }])
            ->firstOrFail();

        $images = $property->images
            ->map(fn ($img) => [
                'id' => $img->id,
                'url' => Storage::url($img->path),
                'is_cover' => $img->is_cover,
            ])
            ->values();

        return Inertia::render('Properties/Show', [
            'property' => [
                'id' => $property->id,
                'title' => $property->title,
                'slug' => $property->slug,
                'category' => $property->category,
                'city' => $property->city,
                'locality' => $property->locality,
                'address' => $property->address,
                'state' => $property->state,
                'pincode' => $property->pincode,
                'latitude' => $property->latitude,
                'longitude' => $property->longitude,
                'price' => $property->price,
                'price_label' => $property->price_label,
                'rent_amount' => $property->rent_amount,
                'security_deposit' => $property->security_deposit,
                'maintenance_charges' => $property->maintenance_charges,
                'available_from' => optional($property->available_from)->toDateString(),
                'rental_details' => $property->rental_details,
                'resale_details' => $property->resale_details,
                'listing_type' => $property->listing_type,
                'configuration' => $property->configuration,
                'area_sqft' => $property->area_sqft,
                'possession_date' => optional($property->possession_date)->toDateString(),
                'rera_number' => $property->rera_number,
                'description' => $property->description,
                'images' => $images,
                'configurations' => $property->configurations,
                'highlights' => $property->highlights,
                'offers' => $property->offers,
                'amenities' => $property->amenities,
                'specifications' => $property->specifications,
                'location_description' => $property->location_description,
                'map_image_url' => $property->map_image_url,
                'map_url' => $property->map_url,
                'location_advantages' => $property->location_advantages,
                'construction_updates' => $property->construction_updates,
                'faqs' => $property->faqs,
                'developer_info' => $property->developer_info,
                'seo' => $property->seo,
                'lead_settings' => $property->lead_settings,
            ],
        ]);
    }

    private function toCard(Property $p): array
    {
        $cover = $p->images->first();

        return [
            'id' => $p->id,
            'title' => $p->title,
            'slug' => $p->slug,
            'category' => $p->category,
            'city' => $p->city,
            'locality' => $p->locality,
            'price' => $p->price,
            'price_label' => $p->price_label,
            'rent_amount' => $p->rent_amount,
            'security_deposit' => $p->security_deposit,
            'maintenance_charges' => $p->maintenance_charges,
            'listing_type' => $p->listing_type,
            'rental_details' => $p->rental_details,
            'configuration' => $p->configuration,
            'area_sqft' => $p->area_sqft,
            'possession_date' => optional($p->possession_date)->toDateString(),
            'cover_image_url' => $cover ? Storage::url($cover->path) : null,
            'images' => $p->images->map(fn($img) => Storage::url($img->path))->toArray(),
            'featured' => $p->featured,
        ];
    }
}
