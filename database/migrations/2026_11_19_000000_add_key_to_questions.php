<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/*
| A stable key for each question, "<section slug>-<number>" (e.g. "synonyms-4"). Database ids change every
| time the seeder runs; the key does not, so progress saved in the browser keeps pointing at the right question.
*/
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('questions', function (Blueprint $table) {
            $table->string('key')->nullable()->after('id');
        });

        // Fill in keys for questions that are already there.
        DB::table('questions')
            ->join('sections', 'sections.id', '=', 'questions.section_id')
            ->select('questions.id', 'questions.number', 'sections.slug')
            ->orderBy('questions.id')
            ->each(fn ($q) => DB::table('questions')->where('id', $q->id)->update(['key' => "{$q->slug}-{$q->number}"]));

        Schema::table('questions', function (Blueprint $table) {
            $table->unique('key');
        });
    }

    public function down(): void
    {
        Schema::table('questions', function (Blueprint $table) {
            $table->dropUnique(['key']);
            $table->dropColumn('key');
        });
    }
};
