<?php

namespace App\Http\Controllers;

use App\Models\Sensor;
use Inertia\Inertia;

class SensorController extends Controller
{
    private function getAllSensors()
    {
        return Sensor::with(['series' => function ($query) {
            $query->orderBy('id', 'asc');
        }])->get();
    }

    // GET / -> Halaman Ringkasan
    public function ringkasan()
    {
        return Inertia::render('Ringkasan', [
            'sensors' => $this->getAllSensors(),
        ]);
    }

    // GET /peta -> Halaman Peta Sebaran Sensor
    public function peta()
    {
        return Inertia::render('Peta', [
            'sensors' => $this->getAllSensors(),
        ]);
    }

    // GET /sensor/{id} -> Halaman Detail 1 Sensor
    public function show(string $id)
    {
        $sensor = Sensor::with(['series' => function ($query) {
            $query->orderBy('id', 'asc');
        }])->findOrFail($id);

        return Inertia::render('SensorDetail', [
            'sensor' => $sensor,
            'sensors' => $this->getAllSensors(),
        ]);
    }

    // GET /riwayat -> Halaman Riwayat & Tren 7 Hari
    public function riwayat()
    {
        return Inertia::render('Riwayat', [
            'sensors' => $this->getAllSensors(),
        ]);
    }

    // GET /notifikasi -> Halaman Peringatan & Notifikasi
    public function notifikasi()
    {
        return Inertia::render('Notifikasi', [
            'sensors' => $this->getAllSensors(),
        ]);
    }
}