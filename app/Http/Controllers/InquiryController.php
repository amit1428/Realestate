<?php

namespace App\Http\Controllers;

use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class InquiryController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'property_id' => ['nullable', 'integer', Rule::exists('properties', 'id')],
            'name' => ['required', 'string', 'max:120'],
            'mobile' => ['required', 'string', 'max:20'],
            'message' => ['nullable', 'string', 'max:1000'],
            'source_path' => ['nullable', 'string', 'max:255'],
            'type' => ['nullable', 'string', Rule::in(['general', 'site_visit', 'brochure', 'whatsapp'])],
            'visit_date' => ['nullable', 'date'],
        ]);

        $data['type'] = $data['type'] ?? 'general';
        $data['status'] = 'new';
        $data['source_path'] = $data['source_path'] ?? url()->previous();

        Inquiry::query()->create($data);

        return back()->with('success', 'Thanks! We will contact you soon.');
    }
}
