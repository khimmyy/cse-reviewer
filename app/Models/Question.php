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

    /**
     * What the browser may see: everything except the answer key and note.
     * The browser knows each question by its stable key, so "id" here is the key, not the database id.
     */
    public function toPublicArray(): array
    {
        return [
            'id' => $this->key,
            'number' => $this->number,
            'passage_id' => $this->passage_id,
            'stem' => $this->stem,
            'options' => $this->options,
            'image' => $this->image,
            'image_width' => $this->image_width,
            'option_images' => $this->option_images,
            'option_image_widths' => $this->option_image_widths,
        ];
    }

    /** The grading result for one choice (null = left blank). */
    public function resultFor(?int $choice): array
    {
        return [
            'choice' => $choice,
            'correct' => $choice !== null && $this->isCorrect($choice),
            'answer' => $this->answer,
            'alt_answer' => $this->alt_answer,
            'note' => $this->note,
        ];
    }

    /** A choice is right if it matches the reviewer's key or the accepted alternative. */
    public function isCorrect(int $choice): bool
    {
        return $choice === $this->answer || ($this->alt_answer !== null && $choice === $this->alt_answer);
    }
}
