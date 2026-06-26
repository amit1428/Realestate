<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminInquiryController extends Controller
{
    public function index()
    {
        $inquiries = Inquiry::query()
            ->with('property:id,title,slug')
            ->orderByDesc('id')
            ->paginate(30)
            ->through(fn (Inquiry $i) => [
                'id' => $i->id,
                'name' => $i->name,
                'mobile' => $i->mobile,
                'type' => $i->type,
                'status' => $i->status,
                'visit_date' => optional($i->visit_date)->toDateString(),
                'message' => $i->message,
                'source_path' => $i->source_path,
                'created_at' => $i->created_at->toDateTimeString(),
                'contacted_at' => optional($i->contacted_at)->toDateTimeString(),
                'property' => $i->property ? [
                    'id' => $i->property->id,
                    'title' => $i->property->title,
                    'slug' => $i->property->slug,
                ] : null,
            ]);

        return Inertia::render('Admin/Inquiries/Index', [
            'inquiries' => $inquiries,
        ]);
    }

    public function updateStatus(Request $request, Inquiry $inquiry)
    {
        $data = $request->validate([
            'status' => ['required', 'string', \Illuminate\Validation\Rule::in(['new', 'contacted', 'hot', 'lost', 'closed'])],
        ]);

        if ($data['status'] === 'contacted' && !$inquiry->contacted_at) {
            $inquiry->contacted_at = now();
        }

        $inquiry->status = $data['status'];
        $inquiry->save();

        return back();
    }
}
