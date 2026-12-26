<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TestDoc extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'application_id',
        'feature',
        'steps',
        'expected_result',
        'actual_result',
        'status',
        'tested_at',
        'screenshot_url',
    ];

    protected function casts(): array
    {
        return [
            'tested_at' => 'date',
        ];
    }

    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }
}

