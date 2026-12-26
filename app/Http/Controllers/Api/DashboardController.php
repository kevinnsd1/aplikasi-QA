<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Bug;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $bugs = Bug::with('application')->get();
        $totalBugs = $bugs->count();
        $solvedBugs = $bugs->where('status', 'Solved')->count();
        $inProgressBugs = $bugs->where('status', 'In Progress')->count();
        $criticalBugs = $bugs->where('priority', 'Critical')->where('status', '!=', 'Solved')->count();
        $solveRate = $totalBugs > 0 ? (int) round(($solvedBugs / $totalBugs) * 100) : 0;

        // Monthly comparison: last 6 months (Jul - Des based on latest bug or current date)
        $anchor = $bugs->max('created_at')
            ? Carbon::parse($bugs->max('created_at'))->startOfMonth()
            : now()->startOfMonth();

        $monthLabels = [
            1 => 'Jan', 2 => 'Feb', 3 => 'Mar', 4 => 'Apr',
            5 => 'Mei', 6 => 'Jun', 7 => 'Jul', 8 => 'Agu',
            9 => 'Sep', 10 => 'Okt', 11 => 'Nov', 12 => 'Des',
        ];

        $monthlyBugData = [];
        for ($i = 5; $i >= 0; $i--) {
            $monthStart = $anchor->copy()->subMonths($i)->startOfMonth();
            $monthEnd = $monthStart->copy()->endOfMonth();

            $ditemukan = $bugs->filter(function (Bug $b) use ($monthStart, $monthEnd) {
                return $b->created_at && $b->created_at->between($monthStart, $monthEnd);
            })->count();

            $teratasi = $bugs->filter(function (Bug $b) use ($monthStart, $monthEnd) {
                return $b->status === 'Solved'
                    && $b->resolved_at
                    && $b->resolved_at->between($monthStart, $monthEnd);
            })->count();

            $monthlyBugData[] = [
                'bulan' => $monthLabels[(int) $monthStart->format('n')],
                'ditemukan' => $ditemukan,
                'teratasi' => $teratasi,
            ];
        }

        // Cumulative resolution trend across the 6 periods
        $resolutionTrendData = [];
        for ($i = 5; $i >= 0; $i--) {
            $cutoff = $anchor->copy()->subMonths($i)->endOfMonth();
            $upTo = $bugs->filter(fn (Bug $b) => $b->created_at && $b->created_at->lte($cutoff));
            $countUpTo = $upTo->count();
            $solvedUpTo = $upTo->filter(fn (Bug $b) => $b->status === 'Solved' && $b->resolved_at && $b->resolved_at->lte($cutoff));
            $onTimeUpTo = $solvedUpTo->filter(fn (Bug $b) => $b->deadline && $b->resolved_at->lte($b->deadline->copy()->endOfDay()));

            $selesaiPct = $countUpTo > 0 ? (int) round(($solvedUpTo->count() / $countUpTo) * 100) : 0;
            $tepatWaktuPct = $countUpTo > 0 ? (int) round(($onTimeUpTo->count() / $countUpTo) * 100) : 0;

            $resolutionTrendData[] = [
                'minggu' => 'Mgg '.(6 - $i),
                'selesai' => $selesaiPct,
                'tepatWaktu' => $tepatWaktuPct,
            ];
        }

        // Application bug report table
        $appReports = Application::with('bugs')
            ->orderBy('id')
            ->get()
            ->map(function (Application $app) {
                $total = $app->bugs->count();
                $solved = $app->bugs->where('status', 'Solved')->count();
                $remaining = $total - $solved;
                $critical = $app->bugs
                    ->where('priority', 'Critical')
                    ->where('status', '!=', 'Solved')
                    ->count();

                if ($critical >= 2 || $remaining > 5) {
                    $status = 'Perlu Perhatian';
                } elseif ($critical > 0 || $remaining > 1) {
                    $status = 'Dalam Perbaikan';
                } else {
                    $status = 'Stabil';
                }

                return [
                    'id' => $app->code,
                    'aplikasi' => $app->name,
                    'pic' => $app->pic ?? '-',
                    'totalBug' => $total,
                    'teratasi' => $solved,
                    'sisaBug' => $remaining,
                    'critical' => $critical,
                    'status' => $status,
                ];
            })
            ->values();

        return response()->json([
            'data' => [
                'summary' => [
                    'totalBugs' => $totalBugs,
                    'solvedBugs' => $solvedBugs,
                    'solveRate' => $solveRate,
                    'inProgressBugs' => $inProgressBugs,
                    'criticalBugs' => $criticalBugs,
                ],
                'monthlyBugData' => $monthlyBugData,
                'resolutionTrendData' => $resolutionTrendData,
                'appReports' => $appReports,
            ],
        ]);
    }
}

