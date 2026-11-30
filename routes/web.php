<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SensorController;
use Illuminate\Support\Facades\Route;

// Jalur tamu (hanya bisa diakses kalau belum login)
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

// Jalur terlindungi (Pilihan B: wajib login untuk akses semua halaman AquaWatch)
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/', [SensorController::class, 'ringkasan'])->name('home');
    Route::get('/peta', [SensorController::class, 'peta'])->name('peta');
    Route::get('/sensor/{id}', [SensorController::class, 'show'])->name('sensor.show');
    Route::get('/riwayat', [SensorController::class, 'riwayat'])->name('riwayat');
    Route::get('/notifikasi', [SensorController::class, 'notifikasi'])->name('notifikasi');

    Route::get('/lapor', [ReportController::class, 'index'])->name('lapor');
    Route::post('/lapor', [ReportController::class, 'store'])->name('lapor.store');
});