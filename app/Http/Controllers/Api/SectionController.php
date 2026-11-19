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
            'questions' => $section->questions->map(fn ($q) => $q->toPublicArray())->values(),
        ]);
    }

    /** Grade the submitted choices: { "answers": { "<question key>": <choice index> } }. */
    public function check(Request $request, Section $section): JsonResponse
    {
        $validated = $request->validate([
            'answers' => ['required', 'array', 'min:1', 'max:200'],
            'answers.*' => ['required', 'integer', 'min:0', 'max:4'],
        ]);

        $questions = $section->questions()->whereIn('key', array_map('strval', array_keys($validated['answers'])))->get();

        $results = [];
        foreach ($questions as $q) {
            $results[$q->key] = $q->resultFor((int) $validated['answers'][$q->key]);
        }

        return response()->json(['results' => (object) $results]);
    }
}
