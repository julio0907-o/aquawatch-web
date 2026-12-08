<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SensorController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

Route::middleware('auth')->group(function () {
    Route::get('/', [SensorController::class, 'ringkasan'])->name('ringkasan');
    Route::get('/peta', [SensorController::class, 'peta'])->name('peta');
    Route::get('/sensor/{id}', [SensorController::class, 'show'])->name('sensor.show');
    Route::get('/riwayat', [SensorController::class, 'riwayat'])->name('riwayat');
    Route::get('/notifikasi', [SensorController::class, 'notifikasi'])->name('notifikasi');

    Route::get('/lapor', [ReportController::class, 'index'])->name('lapor');
    Route::post('/lapor', [ReportController::class, 'store']);

    Route::get('/profil', [ProfileController::class, 'show'])->name('profil');
    Route::put('/profil', [ProfileController::class, 'update'])->name('profil.update');

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});