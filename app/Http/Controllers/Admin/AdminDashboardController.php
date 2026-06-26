<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Models\Property;
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'published' => Property::query()->where('status', 'published')->count(),
                'drafts' => Property::query()->where('status', 'draft')->count(),
                'inquiries' => Inquiry::query()->count(),
                'new_inquiries' => Inquiry::query()->whereNull('contacted_at')->count(),
            ],
        ]);
    }
}
