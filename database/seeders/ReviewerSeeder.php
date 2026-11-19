<?php

namespace Database\Seeders;

use App\Models\Passage;
use App\Models\Question;
use App\Models\Section;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ReviewerSeeder extends Seeder
{
    public function run(): void
    {
        $data = json_decode(file_get_contents(database_path('data/questions.json')), true, flags: JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($data) {
            Question::query()->delete();
            Passage::query()->delete();
            Section::query()->delete();

            foreach ($data['sections'] as $position => $s) {
                $section = Section::create([
                    'slug' => $s['id'],
                    'category' => $s['cat'],
                    'title' => $s['title'],
                    'directions' => $s['dir'],
                    'monospace' => ! empty($s['mono']),
                    'position' => $position,
                ]);

                $passages = [];
                foreach ($s['groups'] ?? [] as $key => $g) {
                    $passages[$key] = Passage::create([
                        'section_id' => $section->id,
                        'key' => $key,
                        'title' => $g['title'],
                        'html' => $g['html'],
                    ])->id;
                }

                foreach ($s['items'] as $i => $q) {
                    Question::create([
                        'key' => $s['id'].'-'.$q['n'],
                        'section_id' => $section->id,
                        'passage_id' => isset($q['g']) ? ($passages[$q['g']] ?? null) : null,
                        'number' => $q['n'],
                        'position' => $i,
                        'stem' => $q['stem'],
                        'options' => $q['opts'],
                        'answer' => $q['ans'],
                        'alt_answer' => $q['alt'] ?? null,
                        'note' => $q['note'] ?? null,
                        'image' => $q['img'] ?? null,
                        'image_width' => $q['imgw'] ?? null,
                        'option_images' => $q['oimg'] ?? null,
                        'option_image_widths' => $q['oimgw'] ?? null,
                    ]);
                }
            }
        });
    }
}
