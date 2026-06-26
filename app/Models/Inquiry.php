<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inquiry extends Model
{
    protected $fillable = [
        'property_id',
        'name',
        'mobile',
        'email',
        'message',
        'source_path',
        'type',
        'status',
        'visit_date',
        'contacted_at',
    ];

    protected $casts = [
        'contacted_at' => 'datetime',
        'visit_date' => 'datetime',
    ];

    public function property(): BelongsTo
    {
        return $this->belongsTo(Property::class);
    }
}
