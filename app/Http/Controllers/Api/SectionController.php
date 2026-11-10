<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Section;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SectionController extends Controller
{
    /** All sections with their question counts. */
    public function index(): JsonResponse
    {
        $sections = Section::withCount('questions')->orderBy('position')->get()
            ->map(fn (Section $s) => [
                'slug' => $s->slug,
                'category' => $s->category,
                'title' => $s->title,
                'total' => $s->questions_count,
            ]);

        return response()->json($sections);
    }

    /** One section with its passages and questions. The answer key is never sent here. */
    public function show(Section $section): JsonResponse
    {
        $section->load(['questions', 'passages']);

        return response()->json([
            'slug' => $section->slug,
            'category' => $section->category,
            'title' => $section->title,
            'directions' => $section->directions,
            'monospace' => $section->monospace,
            'passages' => $section->passages->map(fn ($p) => [
                'id' => $p->id,
                'title' => $p->title,
                'html' => $p->html,
            ])->values(),
            'questions' => $section->questions->map(fn ($q) => [
                'id' => $q->id,
                'number' => $q->number,
                'passage_id' => $q->passage_id,
                'stem' => $q->stem,
                'options' => $q->options,
                'image' => $q->image,
                'image_width' => $q->image_width,
                'option_images' => $q->option_images,
                'option_image_widths' => $q->option_image_widths,
            ])->values(),
        ]);
    }

    /** Grade the submitted choices: { "answers": { "<question id>": <choice index> } }. */
    public function check(Request $request, Section $section): JsonResponse
    {
        $validated = $request->validate([
            'answers' => ['required', 'array', 'min:1'],
            'answers.*' => ['required', 'integer', 'min:0', 'max:4'],
        ]);

        $questions = $section->questions()->whereIn('id', array_keys($validated['answers']))->get();

        $results = [];
        foreach ($questions as $q) {
            $choice = (int) $validated['answers'][$q->id];
            $results[$q->id] = [
                'choice' => $choice,
                'correct' => $q->isCorrect($choice),
                'answer' => $q->answer,
                'alt_answer' => $q->alt_answer,
                'note' => $q->note,
            ];
        }

        return response()->json(['results' => (object) $results]);
    }
}
