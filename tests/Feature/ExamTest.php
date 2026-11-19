<?php

namespace Tests\Feature;

use App\Models\Question;
use App\Models\Section;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExamTest extends TestCase
{
    use RefreshDatabase;

    protected $seed = true;

    public function test_blueprints_match_the_official_item_counts_and_times(): void
    {
        $this->getJson('/api/exams')
            ->assertOk()
            ->assertJsonPath('passing_rate', 80)
            ->assertJsonPath('levels.0.key', 'professional')
            ->assertJsonPath('levels.0.total', 150)
            ->assertJsonPath('levels.0.minutes', 190)
            ->assertJsonPath('levels.1.key', 'subprofessional')
            ->assertJsonPath('levels.1.total', 145)
            ->assertJsonPath('levels.1.minutes', 160);
    }

    public function test_every_blueprint_section_exists_and_has_enough_questions(): void
    {
        foreach (config('exam.levels') as $key => $level) {
            foreach ($level['parts'] as $part) {
                foreach ($part['sections'] as $slug => $count) {
                    $section = Section::withCount('questions')->where('slug', $slug)->first();
                    $this->assertNotNull($section, "$key: section $slug is missing");
                    $this->assertGreaterThanOrEqual($count, $section->questions_count, "$key: $slug has too few questions");
                }
            }
        }
    }

    public function test_an_exam_has_the_full_item_count_and_no_answers(): void
    {
        foreach (['professional' => 150, 'subprofessional' => 145] as $level => $total) {
            $exam = $this->getJson("/api/exams/$level")->assertOk()->json();
            $questions = collect($exam['parts'])->flatMap(fn ($p) => collect($p['sections'])->flatMap(fn ($s) => $s['questions']));

            $this->assertSame($total, $exam['total']);
            $this->assertCount($total, $questions);
            $this->assertCount($total, $questions->pluck('id')->unique());
            $this->assertArrayNotHasKey('answer', $questions->first());
            $this->assertArrayNotHasKey('note', $questions->first());
        }
    }

    public function test_passage_questions_come_with_their_passage(): void
    {
        $exam = $this->getJson('/api/exams/professional')->json();
        foreach ($exam['parts'] as $part) {
            foreach ($part['sections'] as $section) {
                $passageIds = collect($section['passages'])->pluck('id');
                foreach ($section['questions'] as $q) {
                    if ($q['passage_id']) {
                        $this->assertTrue($passageIds->contains($q['passage_id']), "{$section['slug']}: passage missing");
                    }
                }
            }
        }
    }

    public function test_grading_scores_answers_and_counts_blanks_as_wrong(): void
    {
        $exam = $this->getJson('/api/exams/subprofessional')->json();
        $ids = collect($exam['parts'])->flatMap(fn ($p) => collect($p['sections'])->flatMap(fn ($s) => $s['questions']))->pluck('id');
        $key = Question::whereIn('key', $ids)->pluck('answer', 'key');

        // Answer the first 120 correctly and leave the other 25 blank: 120 / 145 = 82.76%.
        $answers = $ids->take(120)->mapWithKeys(fn ($id) => [$id => $key[$id]])->all();

        $this->postJson('/api/exams/subprofessional/grade', ['question_ids' => $ids->all(), 'answers' => $answers])
            ->assertOk()
            ->assertJsonPath('total', 145)
            ->assertJsonPath('correct', 120)
            ->assertJsonPath('percent', 82.76)
            ->assertJsonPath('passed', true)
            ->assertJsonPath("results.{$ids->last()}.choice", null)
            ->assertJsonPath("results.{$ids->last()}.correct", false)
            ->assertJsonCount(4, 'parts');
    }

    public function test_a_low_score_fails(): void
    {
        $exam = $this->getJson('/api/exams/professional')->json();
        $ids = collect($exam['parts'])->flatMap(fn ($p) => collect($p['sections'])->flatMap(fn ($s) => $s['questions']))->pluck('id');

        $this->postJson('/api/exams/professional/grade', ['question_ids' => $ids->all(), 'answers' => []])
            ->assertOk()
            ->assertJsonPath('correct', 0)
            ->assertJsonPath('passed', false);
    }

    public function test_unknown_level_is_404(): void
    {
        $this->getJson('/api/exams/expert')->assertNotFound();
        $this->postJson('/api/exams/expert/grade', ['question_ids' => [1], 'answers' => []])->assertNotFound();
    }
}
