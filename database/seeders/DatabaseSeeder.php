<?php

namespace Database\Seeders;

use App\Models\Sensor;
use App\Models\SensorReading;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Buat 1 akun warga contoh untuk tes login
        User::updateOrCreate(
            ['email' => 'warga@aquawatch.id'],
            [
                'name' => 'Warga AquaWatch',
                'password' => Hash::make('password123'),
            ]
        );

        // 2. Isi 6 sensor dan 7 hari riwayatnya (sama persis dengan lib/data.ts)
        $days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
        $w = [0.1, 0, -0.1, 0.05, 0.15, -0.05, 0];

        $sensors = [
            ['id' => 's1', 'name' => 'Sungai Bening – Hulu', 'area' => 'Hulu Sungai', 'x' => 14, 'y' => 22, 'base' => [7.2, 2.0, 180, 7.8]],
            ['id' => 's2', 'name' => 'Sumur Warga RW 03', 'area' => 'Permukiman RW 03', 'x' => 38, 'y' => 70, 'base' => [6.3, 8.0, 420, 6.5]],
            ['id' => 's3', 'name' => 'Muara Sungai Bening', 'area' => 'Muara Hilir', 'x' => 86, 'y' => 80, 'base' => [7.9, 38.0, 650, 3.6]],
            ['id' => 's4', 'name' => 'Waduk Tengah', 'area' => 'Kawasan Waduk', 'x' => 52, 'y' => 38, 'base' => [7.5, 2.5, 250, 6.8]],
            ['id' => 's5', 'name' => 'Saluran Pasar', 'area' => 'Area Pasar', 'x' => 70, 'y' => 56, 'base' => [6.9, 14.0, 320, 4.8]],
            ['id' => 's6', 'name' => 'Mata Air Dusun', 'area' => 'Dusun Atas', 'x' => 24, 'y' => 46, 'base' => [7.0, 1.2, 140, 8.1]],
        ];

        foreach ($sensors as $s) {
            Sensor::updateOrCreate(
                ['id' => $s['id']],
                [
                    'name' => $s['name'],
                    'area' => $s['area'],
                    'x' => $s['x'],
                    'y' => $s['y'],
                ]
            );

            SensorReading::where('sensor_id', $s['id'])->delete();

            [$ph, $turb, $tds, $do] = $s['base'];
            foreach ($days as $i => $day) {
                $f = $w[$i];
                SensorReading::create([
                    'sensor_id' => $s['id'],
                    'day' => $day,
                    'ph' => round($ph + $f, 2),
                    'turbidity' => round(max(0.1, $turb * (1 + $f)), 1),
                    'tds' => round($tds * (1 + $f)),
                    'do' => round(max(0.5, $do - $f), 2),
                ]);
            }
        }
    }
}