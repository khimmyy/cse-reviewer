<?php

use App\Http\Controllers\Api\ExamController;
use App\Http\Controllers\Api\SectionController;
use Illuminate\Support\Facades\Route;

Route::get('/sections', [SectionController::class, 'index']);
Route::get('/sections/{section}', [SectionController::class, 'show']);
// Grading reveals answers, so it is rate-limited per IP address to make collecting the whole key slow.
Route::post('/sections/{section}/check', [SectionController::class, 'check'])->middleware('throttle:120,1');

Route::get('/exams', [ExamController::class, 'index']);
Route::get('/exams/{level}', [ExamController::class, 'show'])->middleware('throttle:20,1');
Route::post('/exams/{level}/grade', [ExamController::class, 'grade'])->middleware('throttle:10,1');
