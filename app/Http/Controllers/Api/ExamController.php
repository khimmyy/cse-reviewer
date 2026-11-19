<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Section;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

/** Timed mock exams built from config/exam.php. */
class ExamController extends Controller
{
    /** Both levels with their parts and item counts, for the start screen. */
    public function index(): JsonResponse
    {
        $levels = collect(config('exam.levels'))->map(fn (array $level, string $key) => [
            'key' => $key,
            'title' => $level['title'],
            'minutes' => $level['minutes'],
            'total' => $this->total($level),
            'parts' => collect($level['parts'])->map(fn ($p) => [
                'key' => $p['key'],
                'title' => $p['title'],
                'total' => array_sum($p['sections']),
            ])->values(),
        ])->values();

        return response()->json(['passing_rate' => config('exam.passing_rate'), 'levels' => $levels]);
    }

    /** A new random exam for one level. The answer key is never sent here. */
    public function show(string $level): JsonResponse
    {
        $config = $this->level($level);
        $sections = Section::with(['questions', 'passages'])
            ->whereIn('slug', $this->slugs($config))->get()->keyBy('slug');

        $parts = collect($config['parts'])->map(fn (array $part) => [
            'key' => $part['key'],
            'title' => $part['title'],
            'sections' => collect($part['sections'])
                ->filter(fn ($count, $slug) => $sections->has($slug))
                ->map(function (int $count, string $slug) use ($sections) {
                    $section = $sections[$slug];
                    $picked = $this->draw($section->questions, $count);
                    $passageIds = $picked->pluck('passage_id')->filter()->unique();

                    return [
                        'slug' => $slug,
                        'title' => $section->title,
                        'directions' => $section->directions,
                        'monospace' => $section->monospace,
                        // Choices may be shown in a shuffled order, except where they match labels in the stem.
                        'fixed_order' => in_array($slug, config('exam.fixed_order_sections', []), true),
                        'passages' => $section->passages->whereIn('id', $passageIds)
                            ->map(fn ($p) => ['id' => $p->id, 'title' => $p->title, 'html' => $p->html])->values(),
                        'questions' => $picked->map(fn (Question $q) => $q->toPublicArray())->values(),
                    ];
                })->values(),
        ]);

        return response()->json([
            'level' => $level,
            'title' => $config['title'],
            'minutes' => $config['minutes'],
            'passing_rate' => config('exam.passing_rate'),
            'total' => $parts->sum(fn ($p) => $p['sections']->sum(fn ($s) => $s['questions']->count())),
            'parts' => $parts,
        ]);
    }

    /**
     * Grade a finished exam. Body: { "question_ids": ["<key>", ...], "answers": { "<key>": <choice> } }.
     * Every listed question counts toward the score; blanks count as wrong. Choices are original indexes,
     * not the shuffled positions the browser may have shown.
     */
    public function grade(Request $request, string $level): JsonResponse
    {
        $config = $this->level($level);
        $validated = $request->validate([
            'question_ids' => ['required', 'array', 'min:1', 'max:'.$this->total($config)],
            'question_ids.*' => ['string', 'distinct'],
            'answers' => ['present', 'array'],
            'answers.*' => ['nullable', 'integer', 'min:0', 'max:4'],
        ]);

        $partOf = [];
        foreach ($config['parts'] as $part) {
            foreach (array_keys($part['sections']) as $slug) {
                $partOf[$slug] = $part['key'];
            }
        }

        $questions = Question::query()
            ->join('sections', 'sections.id', '=', 'questions.section_id')
            ->whereIn('questions.key', $validated['question_ids'])
            ->whereIn('sections.slug', array_keys($partOf))
            ->get(['questions.*', 'sections.slug as section_slug', 'sections.title as section_title']);

        $results = [];
        $parts = collect($config['parts'])->mapWithKeys(fn ($p) => [
            $p['key'] => ['key' => $p['key'], 'title' => $p['title'], 'correct' => 0, 'total' => 0],
        ])->all();
        $sections = [];

        foreach ($questions as $q) {
            $choice = $validated['answers'][$q->key] ?? null;
            $result = $q->resultFor($choice === null ? null : (int) $choice);
            $results[$q->key] = $result;
            $key = $partOf[$q->section_slug];
            $parts[$key]['total']++;
            $parts[$key]['correct'] += $result['correct'] ? 1 : 0;
            $sections[$q->section_slug] ??= ['slug' => $q->section_slug, 'title' => $q->section_title, 'correct' => 0, 'total' => 0];
            $sections[$q->section_slug]['total']++;
            $sections[$q->section_slug]['correct'] += $result['correct'] ? 1 : 0;
        }

        $total = count($results);
        $correct = collect($results)->where('correct', true)->count();
        $percent = $total ? round($correct / $total * 100, 2) : 0;

        return response()->json([
            'correct' => $correct,
            'total' => $total,
            'percent' => $percent,
            'passed' => $percent >= config('exam.passing_rate'),
            'parts' => array_values($parts),
            'sections' => array_values($sections),
            'results' => (object) $results,
        ]);
    }

    /**
     * Pick $count questions at random. Questions that share a reading passage are kept together,
     * so a passage is drawn as a block; the picks are returned in their original order.
     */
    private function draw(Collection $questions, int $count): Collection
    {
        $units = $questions
            ->groupBy(fn (Question $q) => $q->passage_id ? 'p'.$q->passage_id : 'q'.$q->id)
            ->shuffle();

        $picked = collect();
        foreach ($units as $unit) {
            if ($picked->count() >= $count) {
                break;
            }
            $picked = $picked->concat($unit->take($count - $picked->count()));
        }

        return $picked->sortBy('position')->values();
    }

    private function level(string $level): array
    {
        return config("exam.levels.$level") ?? abort(404, 'Unknown exam level.');
    }

    private function slugs(array $level): array
    {
        return collect($level['parts'])->flatMap(fn ($p) => array_keys($p['sections']))->all();
    }

    private function total(array $level): int
    {
        return collect($level['parts'])->sum(fn ($p) => array_sum($p['sections']));
    }
}
