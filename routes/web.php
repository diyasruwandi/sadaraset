<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BlueprintController;
use App\Http\Controllers\DisciplineLogController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LiteracyController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/literasi', LiteracyController::class)->name('literasi');

Route::middleware('guest')->group(function (): void {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register'])->name('register.store');
});

Route::middleware('auth')->group(function (): void {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/ruang-investor', [BlueprintController::class, 'index'])->name('investor.space');
    Route::post('/blueprint', [BlueprintController::class, 'store'])->name('blueprints.store');
    Route::post('/blueprint/{rencanaFinansial}/sign-contract', [BlueprintController::class, 'signContract'])->name('blueprints.sign');
    Route::delete('/blueprint/{rencanaFinansial}', [BlueprintController::class, 'destroy'])->name('blueprints.destroy');
    Route::get('/blueprint/{rencanaFinansial}/print', [BlueprintController::class, 'print'])->name('blueprints.print');

    Route::post('/habit-logs', [DisciplineLogController::class, 'store'])->name('discipline-logs.store');
    Route::delete('/habit-logs/{logDisiplin}', [DisciplineLogController::class, 'destroy'])->name('discipline-logs.destroy');
});
