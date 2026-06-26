<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Property;
use App\Models\PropertyImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminPropertyController extends Controller
{
    public function index(Request $request)
    {
        $q = $request->string('q')->toString();
        $status = $request->string('status')->toString();
        $category = $request->string('category')->toString();
        $listingType = $request->string('listing_type')->toString();

        $query = Property::query()->withCount('images')->orderByDesc('id');

        if ($q !== '') {
            $query->where(function ($sub) use ($q) {
                $sub->where('title', 'like', "%{$q}%")
                    ->orWhere('city', 'like', "%{$q}%")
                    ->orWhere('locality', 'like', "%{$q}%");
            });
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($category !== '') {
            $query->where('category', $category);
        }

        if ($listingType !== '') {
            $query->where('listing_type', $listingType);
        }

        $properties = $query
            ->paginate(20)
            ->through(fn (Property $p) => [
                'id' => $p->id,
                'title' => $p->title,
                'slug' => $p->slug,
                'category' => $p->category,
                'listing_type' => $p->listing_type,
                'city' => $p->city,
                'locality' => $p->locality,
                'status' => $p->status,
                'featured' => $p->featured,
                'images_count' => $p->images_count,
                'updated_at' => $p->updated_at->toDateTimeString(),
            ])
            ->withQueryString();

        return Inertia::render('Admin/Properties/Index', [
            'filters' => [
                'q' => $q !== '' ? $q : null,
                'status' => $status !== '' ? $status : null,
                'category' => $category !== '' ? $category : null,
                'listing_type' => $listingType !== '' ? $listingType : null,
            ],
            'properties' => $properties,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Properties/Create');
    }

    public function store(Request $request)
    {
        $data = $this->validateProperty($request);

        $property = Property::query()->create([
            ...$data,
            'slug' => $this->uniqueSlug($data['title']),
        ]);

        $this->storeImages($request, $property);

        return redirect()->route('admin.properties.edit', $property);
    }

    public function edit(Property $property)
    {
        $property->load(['images' => function ($q) {
            $q->orderByDesc('is_cover')->orderBy('sort_order');
        }]);

        return Inertia::render('Admin/Properties/Edit', [
            'property' => [
                'id' => $property->id,
                'title' => $property->title,
                'slug' => $property->slug,
                'category' => $property->category,
                'listing_type' => $property->listing_type,
                'city' => $property->city,
                'locality' => $property->locality,
                'address' => $property->address,
                'price' => $property->price,
                'price_label' => $property->price_label,
                'rent_amount' => $property->rent_amount,
                'security_deposit' => $property->security_deposit,
                'maintenance_charges' => $property->maintenance_charges,
                'available_from' => optional($property->available_from)->toDateString(),
                'rental_details' => $property->rental_details ?? [],
                'resale_details' => $property->resale_details ?? [],
                'configuration' => $property->configuration,
                'area_sqft' => $property->area_sqft,
                'possession_date' => optional($property->possession_date)->toDateString(),
                'rera_number' => $property->rera_number,
                'featured' => $property->featured,
                'status' => $property->status,
                'description' => $property->description,
                'state' => $property->state,
                'pincode' => $property->pincode,
                'latitude' => $property->latitude,
                'longitude' => $property->longitude,
                'location_description' => $property->location_description,
                'map_image_url' => $property->map_image_url,
                'map_url' => $property->map_url,
                'brochure_path' => $property->brochure_path ? \Illuminate\Support\Facades\Storage::url($property->brochure_path) : null,
                'configurations' => $property->configurations ?? [],
                'highlights' => $property->highlights ?? [],
                'offers' => $property->offers ?? [],
                'amenities' => $property->amenities ?? [],
                'specifications' => $property->specifications ?? [],
                'location_advantages' => $property->location_advantages ?? [],
                'construction_updates' => $property->construction_updates ?? [],
                'faqs' => $property->faqs ?? [],
                'developer_info' => $property->developer_info ?? [],
                'seo' => $property->seo ?? [],
                'lead_settings' => $property->lead_settings ?? [],
                'images' => $property->images->map(fn (PropertyImage $img) => [
                    'id' => $img->id,
                    'url' => Storage::url($img->path),
                    'path' => $img->path,
                    'is_cover' => $img->is_cover,
                    'sort_order' => $img->sort_order,
                    'category' => $img->category,
                ])->values(),
            ],
        ]);
    }

    public function update(Request $request, Property $property)
    {
        $data = $this->validateProperty($request, $property);
        $property->update($data);

        $this->storeImages($request, $property);

        $coverImageId = $request->integer('cover_image_id');
        if ($coverImageId) {
            $property->images()->update(['is_cover' => false]);
            $property->images()->whereKey($coverImageId)->update(['is_cover' => true]);
        } else {
            // Find an image marked as cover from frontend if id isn't explicitly set via cover_image_id
            $coverPath = collect($request->input('gallery_images'))->firstWhere('is_cover', true)['path'] ?? null;
            if ($coverPath) {
                $property->images()->update(['is_cover' => false]);
                $property->images()->where('path', $coverPath)->update(['is_cover' => true]);
            }
        }

        return redirect()->route('admin.properties.edit', $property);
    }

    public function destroy(Property $property)
    {
        $property->delete();

        return redirect()->route('admin.properties.index');
    }

    public function deleteImage(Property $property, PropertyImage $image)
    {
        if ($image->property_id !== $property->id) {
            abort(404);
        }

        Storage::disk('public')->delete($image->path);
        $image->delete();

        if (! $property->images()->where('is_cover', true)->exists()) {
            $next = $property->images()->orderBy('sort_order')->first();
            if ($next) {
                $next->update(['is_cover' => true]);
            }
        }

        return back();
    }

    private function validateProperty(Request $request, ?Property $property = null): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'category' => ['required', Rule::in(['residential', 'commercial'])],
            'listing_type' => ['required', Rule::in(['new_project', 'rent', 'resale'])],
            'city' => ['required', 'string', 'max:120'],
            'locality' => ['required', 'string', 'max:120'],
            'address' => ['nullable', 'string', 'max:190'],
            'state' => ['nullable', 'string', 'max:120'],
            'pincode' => ['nullable', 'string', 'max:20'],
            'latitude' => ['nullable', 'numeric'],
            'longitude' => ['nullable', 'numeric'],
            'location_description' => ['nullable', 'string', 'max:5000'],
            'map_image_url' => ['nullable', 'string', 'max:255'],
            'map_url' => ['nullable', 'string', 'max:500'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'price_label' => ['nullable', 'string', 'max:120'],
            'rent_amount' => ['nullable', 'numeric', 'min:0'],
            'security_deposit' => ['nullable', 'numeric', 'min:0'],
            'maintenance_charges' => ['nullable', 'numeric', 'min:0'],
            'available_from' => ['nullable', 'date'],
            'brochure' => ['nullable', 'file', 'mimes:pdf', 'max:10240'], // 10MB max
            'rental_details' => ['nullable', 'array'],
            'resale_details' => ['nullable', 'array'],
            'configuration' => ['nullable', 'string', 'max:120'],
            'area_sqft' => ['nullable', 'integer', 'min:0'],
            'possession_date' => ['nullable', 'date'],
            'rera_number' => ['nullable', 'string', 'max:120'],
            'featured' => ['nullable', 'boolean'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'description' => ['nullable', 'string', 'max:8000'],
            
            'configurations' => ['nullable', 'array'],
            'highlights' => ['nullable', 'array'],
            'offers' => ['nullable', 'array'],
            'amenities' => ['nullable', 'array'],
            'specifications' => ['nullable', 'array'],
            'location_advantages' => ['nullable', 'array'],
            'construction_updates' => ['nullable', 'array'],
            'faqs' => ['nullable', 'array'],
            'lead_settings' => ['nullable', 'array'],
            
            'gallery_images' => ['nullable', 'array'], // Handle async gallery images
        ]);

        // Clean up data based on listing type
        if ($data['listing_type'] === 'rent') {
            $data['configurations'] = [];
            $data['highlights'] = [];
            $data['offers'] = [];
            $data['amenities'] = [];
            $data['specifications'] = [];
            $data['faqs'] = [];
            $data['construction_updates'] = [];
        }

        if (request()->hasFile('brochure')) {
            $data['brochure_path'] = request()->file('brochure')->store('brochures', 'public');
        }

        return $data;
    }

    private function storeImages(Request $request, Property $property): void
    {
        if (! $request->has('gallery_images')) {
            return;
        }

        $galleryImages = $request->input('gallery_images', []);
        
        $existingIds = collect($galleryImages)->pluck('id')->filter()->toArray();
        $property->images()->whereNotIn('id', $existingIds)->delete();

        foreach ($galleryImages as $idx => $img) {
            if (isset($img['id'])) {
                $property->images()->where('id', $img['id'])->update([
                    'sort_order' => $idx,
                    'category' => $img['category'] ?? 'general',
                ]);
            } elseif (isset($img['path'])) {
                $property->images()->create([
                    'path' => $img['path'],
                    'is_cover' => $img['is_cover'] ?? false,
                    'sort_order' => $idx,
                    'category' => $img['category'] ?? 'general',
                ]);
            }
        }
    }

    private function uniqueSlug(string $title): string
    {
        $base = Str::slug($title);
        $slug = $base;
        $i = 2;

        while (Property::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }
}
