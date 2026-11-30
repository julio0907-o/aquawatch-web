<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Models\Sensor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    // GET /lapor -> Halaman Form Lapor & Daftar Riwayat Laporan
    public function index(Request $request)
    {
        $sensors = Sensor::with(['series' => function ($query) {
            $query->orderBy('id', 'asc');
        }])->get();

        $reports = Report::where('user_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(function (Report $report) {
                return [
                    'id' => $report->code,
                    'sensorId' => $report->sensor_id,
                    'kind' => $report->kind,
                    'text' => $report->text,
                    'at' => $report->created_at ? $report->created_at->format('d M Y, H:i') : '',
                    'status' => $report->status,
                    'name' => $report->reporter_name,
                    'contact' => $report->contact,
                ];
            });

        return Inertia::render('Lapor', [
            'sensors' => $sensors,
            'reports' => $reports,
        ]);
    }

    // POST /lapor -> Simpan Laporan Warga ke MySQL
    public function store(Request $request)
    {
        $validated = $request->validate([
            'sensorId' => ['required', 'string', 'exists:sensors,id'],
            'kind' => ['required', 'string', 'max:100'],
            'text' => ['required', 'string', 'min:10'],
            'name' => ['required', 'string', 'min:3', 'max:100'],
            'contact' => ['required', 'string', 'max:100'],
        ]);

        $code = 'LP-' . random_int(10000, 99999);

        Report::create([
            'code' => $code,
            'user_id' => $request->user()->id,
            'sensor_id' => $validated['sensorId'],
            'kind' => $validated['kind'],
            'text' => $validated['text'],
            'status' => 'Diterima',
            'reporter_name' => $validated['name'],
            'contact' => $validated['contact'],
        ]);

        return redirect()->back()->with('success', "Laporan berhasil dikirim dengan kode {$code}.");
    }
}