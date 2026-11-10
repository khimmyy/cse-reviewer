<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sections', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('category');
            $table->string('title');
            $table->text('directions');
            $table->boolean('monospace')->default(false);
            $table->unsignedInteger('position');
            $table->timestamps();
        });

        Schema::create('passages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('section_id')->constrained()->cascadeOnDelete();
            $table->string('key');
            $table->string('title');
            $table->longText('html');
            $table->timestamps();
            $table->unique(['section_id', 'key']);
        });

        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('section_id')->constrained()->cascadeOnDelete();
            $table->foreignId('passage_id')->nullable()->constrained()->nullOnDelete();
            $table->unsignedInteger('number');
            $table->unsignedInteger('position');
            $table->longText('stem');
            $table->json('options');
            $table->unsignedTinyInteger('answer');
            $table->unsignedTinyInteger('alt_answer')->nullable();
            $table->text('note')->nullable();
            $table->longText('image')->nullable();
            $table->unsignedInteger('image_width')->nullable();
            $table->json('option_images')->nullable();
            $table->json('option_image_widths')->nullable();
            $table->timestamps();
            $table->unique(['section_id', 'number']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('questions');
        Schema::dropIfExists('passages');
        Schema::dropIfExists('sections');
    }
};
