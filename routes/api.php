<?php

use App\Http\Controllers\Api\ExamController;
use App\Http\Controllers\Api\SectionController;
use Illuminate\Support\Facades\Route;

Route::get('/sections', [SectionController::class, 'index']);
Route::get('/sections/{section}', [SectionController::class, 'show']);
Route::post('/sections/{section}/check', [SectionController::class, 'check']);

Route::get('/exams', [ExamController::class, 'index']);
Route::get('/exams/{level}', [ExamController::class, 'show']);
Route::post('/exams/{level}/grade', [ExamController::class, 'grade']);
