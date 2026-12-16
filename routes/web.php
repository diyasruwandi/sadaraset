<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\LiteracyController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/literasi', LiteracyController::class)->name('literasi');
