<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ManualBook extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'application_id',
        'title',
        'description',
        'version',
        'updated_date',
        'cover_url',
        'pdf_name',
        'pdf_url',
    ];

    protected function casts(): array
    {
        return [
            'updated_date' => 'date',
        ];
    }

    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }
}

