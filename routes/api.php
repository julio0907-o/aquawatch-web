<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SensorController;
use Illuminate\Support\Facades\Route;

// Jalur publik (bisa diakses tanpa token login)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/sensors', [SensorController::class, 'index']);
Route::get('/sensors/{id}', [SensorController::class, 'show']);

// Jalur terlindungi (wajib kirim token login)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/reports', [ReportController::class, 'index']);
    Route::post('/reports', [ReportController::class, 'store']);
});