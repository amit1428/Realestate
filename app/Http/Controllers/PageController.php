<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PageController extends Controller
{
    public function home()
    {
        $featured = Property::query()
            ->where('status', 'published')
            ->where('featured', true)
            ->orderByDesc('id')
            ->limit(8)
            ->with(['images' => function ($q) {
                $q->orderByDesc('is_cover')->orderBy('sort_order');
            }])
            ->get()
            ->map(fn (Property $p) => $this->toCard($p));

        $publishedProperties = Property::where('status', 'published');
        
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

        return Inertia::render('Home', [
            'featured' => $featured,
            'locations' => $locations,
            'configurations' => $configurations,
        ]);
    }

    public function about()
    {
        return Inertia::render('About');
    }

    public function services()
    {
        return Inertia::render('Services');
    }

    public function contact()
    {
        return Inertia::render('Contact');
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
            'configuration' => $p->configuration,
            'area_sqft' => $p->area_sqft,
            'possession_date' => optional($p->possession_date)->toDateString(),
            'cover_image_url' => $cover ? Storage::url($cover->path) : null,
        ];
    }
}
