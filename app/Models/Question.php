<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Question extends Model
{
    protected $guarded = [];

    protected $casts = [
        'options' => 'array',
        'option_images' => 'array',
        'option_image_widths' => 'array',
    ];

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class);
    }

    /** A choice is right if it matches the reviewer's key or the accepted alternative. */
    public function isCorrect(int $choice): bool
    {
        return $choice === $this->answer || ($this->alt_answer !== null && $choice === $this->alt_answer);
    }
}
