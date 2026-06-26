<?php

namespace Database\Seeders;

use App\Models\Property;
use Illuminate\Database\Seeder;

class DummyPropertyDataSeeder extends Seeder
{
    public function run(): void
    {
        $properties = Property::all();

        foreach ($properties as $property) {
            $property->update([
                'highlights' => [
                    ['text' => 'Premium luxury apartments with Italian marble flooring.'],
                    ['text' => 'Located just 5 minutes from the upcoming international airport.'],
                    ['text' => 'Vastu compliant homes with excellent cross ventilation.'],
                    ['text' => 'Over 80% open spaces with beautifully landscaped gardens.'],
                ],
                'amenities' => [
                    ['name' => 'Swimming Pool', 'icon_url' => null],
                    ['name' => 'Gymnasium', 'icon_url' => null],
                    ['name' => 'Clubhouse', 'icon_url' => null],
                    ['name' => 'Children\'s Play Area', 'icon_url' => null],
                    ['name' => '24/7 Security', 'icon_url' => null],
                    ['name' => 'Power Backup', 'icon_url' => null],
                ],
                'configurations' => [
                    [
                        'name' => '2 BHK Luxury',
                        'carpet_area' => '850 sq.ft',
                        'price' => '₹ 1.25 Cr',
                        'floor_plan_url' => null,
                    ],
                    [
                        'name' => '3 BHK Premium',
                        'carpet_area' => '1200 sq.ft',
                        'price' => '₹ 1.85 Cr',
                        'floor_plan_url' => null,
                    ],
                ],
                'faqs' => [
                    [
                        'question' => 'Is this project approved by major banks?',
                        'answer' => 'Yes, the project is RERA registered and approved for home loans by SBI, HDFC, and ICICI Bank.'
                    ],
                    [
                        'question' => 'When is the expected possession date?',
                        'answer' => 'The project is scheduled for possession by December 2027.'
                    ],
                    [
                        'question' => 'Are there any hidden charges in the quoted price?',
                        'answer' => 'No, our pricing is completely transparent. However, government taxes like stamp duty and registration are excluded from the base price.'
                    ]
                ]
            ]);
        }
    }
}
