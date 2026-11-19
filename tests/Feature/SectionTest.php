<?php

namespace Tests\Feature;

use App\Models\Question;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SectionTest extends TestCase
{
    use RefreshDatabase;

    protected $seed = true;

    public function test_questions_are_identified_by_stable_keys(): void
    {
        $this->getJson('/api/sections/synonyms')
            ->assertOk()
            ->assertJsonPath('questions.0.id', 'synonyms-1')
            ->assertJsonMissingPath('questions.0.answer');
    }

    public function test_keys_survive_reseeding_even_though_database_ids_change(): void
    {
        $before = Question::where('key', 'synonyms-4')->first();
        $this->seed();
        $after = Question::where('key', 'synonyms-4')->first();

        $this->assertNotSame($before->id, $after->id);
        $this->assertSame($before->stem, $after->stem);
        $this->assertSame($before->answer, $after->answer);
    }

    public function test_check_grades_by_key(): void
    {
        $q = Question::where('key', 'antonyms-2')->first();
        $wrong = ($q->answer + 1) % 4;

        $this->postJson('/api/sections/antonyms/check', ['answers' => ['antonyms-2' => $q->answer, 'antonyms-3' => $wrong]])
            ->assertOk()
            ->assertJsonPath('results.antonyms-2.correct', true)
            ->assertJsonPath('results.antonyms-2.answer', $q->answer);
    }

    public function test_check_ignores_questions_from_other_sections(): void
    {
        $this->postJson('/api/sections/antonyms/check', ['answers' => ['synonyms-1' => 0]])
            ->assertOk()
            ->assertExactJson(['results' => []]);
    }

    public function test_grading_is_rate_limited(): void
    {
        for ($i = 0; $i < 120; $i++) {
            $this->postJson('/api/sections/antonyms/check', ['answers' => ['antonyms-1' => 0]])->assertOk();
        }
        $this->postJson('/api/sections/antonyms/check', ['answers' => ['antonyms-1' => 0]])->assertStatus(429);
    }
}
