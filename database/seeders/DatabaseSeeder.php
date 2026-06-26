<?php

namespace Database\Seeders;

use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        if (! app()->environment('local')) {
            return;
        }

        User::query()->firstOrCreate(
            ['email' => 'admin@propdalike.local'],
            ['name' => 'Admin', 'password' => 'password']
        );

        $samples = [
            [
                'title' => 'Skyline Heights 2BHK',
                'category' => 'residential',
                'city' => 'Mumbai',
                'locality' => 'Powai',
                'price' => 18500000,
                'configuration' => '2 BHK',
                'area_sqft' => 860,
                'status' => 'published',
                'featured' => true,
            ],
            [
                'title' => 'Harbour View 3BHK',
                'category' => 'residential',
                'city' => 'Navi Mumbai',
                'locality' => 'Nerul',
                'price_label' => 'Price on request',
                'configuration' => '3 BHK',
                'area_sqft' => 1150,
                'possession_date' => '2029-12-01',
                'status' => 'published',
                'featured' => true,
            ],
            [
                'title' => 'Metro Junction 1BHK',
                'category' => 'residential',
                'city' => 'Navi Mumbai',
                'locality' => 'Kharghar',
                'price' => 8900000,
                'configuration' => '1 BHK',
                'area_sqft' => 520,
                'status' => 'published',
                'featured' => false,
            ],
            [
                'title' => 'CBD Corporate Office Space',
                'category' => 'commercial',
                'city' => 'Navi Mumbai',
                'locality' => 'CBD Belapur',
                'price_label' => 'Starting ₹2.1 Cr',
                'configuration' => 'Office Space',
                'area_sqft' => 980,
                'status' => 'published',
                'featured' => true,
            ],
            [
                'title' => 'Highstreet Retail Unit',
                'category' => 'commercial',
                'city' => 'Mumbai',
                'locality' => 'Chembur',
                'price_label' => 'Starting ₹1.4 Cr',
                'configuration' => 'Retail',
                'area_sqft' => 420,
                'status' => 'published',
                'featured' => false,
            ],
        ];

        foreach ($samples as $data) {
            Property::query()->firstOrCreate(
                ['slug' => Str::slug($data['title'])],
                array_merge($data, [
                    'slug' => Str::slug($data['title']),
                    'description' => 'A verified listing with key project details. Contact us to schedule a site visit.',
                ])
            );
        }
    }
}
