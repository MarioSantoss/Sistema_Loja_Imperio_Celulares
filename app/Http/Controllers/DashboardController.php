<?php

namespace App\Http\Controllers;

use App\CashTransactionType;
use App\Models\CashTransaction;
use App\Models\Product;
use App\Models\RepairOrder;
use App\Models\ServiceRequest;
use App\Models\StockMovement;
use App\RepairOrderStatus;
use App\ServiceRequestStatus;
use App\StockMovementType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        if (! $request->user()->hasStoreAccess()) {
            return to_route('repairs.index');
        }

        $today = Carbon::today();
        $weekStart = $today->copy()->subDays(6)->startOfDay();
        $weekMovements = StockMovement::query()
            ->whereBetween('created_at', [$weekStart, $today->copy()->endOfDay()])
            ->get(['type', 'quantity', 'created_at'])
            ->groupBy(fn (StockMovement $movement): string => $movement->created_at->toDateString());

        $weeklyMovement = collect(range(0, 6))->map(function (int $day) use ($weekStart, $weekMovements): array {
            $date = $weekStart->copy()->addDays($day);
            $movements = $weekMovements->get($date->toDateString(), collect());

            return [
                'label' => $date->isoFormat('ddd'),
                'entries' => $movements->where('type', StockMovementType::Entry)->sum('quantity'),
                'exits' => $movements->where('type', StockMovementType::Exit)->sum('quantity'),
            ];
        })->values();

        return Inertia::render('dashboard', [
            'metrics' => [
                'totalProducts' => Product::count(),
                'totalStock' => Product::sum('stock'),
                'lowStock' => Product::whereColumn('stock', '<=', 'minimum_stock')->count(),
                'repairsToday' => RepairOrder::whereDate('created_at', $today)->count(),
                'openRepairs' => RepairOrder::whereIn('status', [
                    RepairOrderStatus::Waiting,
                    RepairOrderStatus::InProgress,
                    RepairOrderStatus::Ready,
                ])->count(),
                'receivedToday' => (float) CashTransaction::query()
                    ->where('type', CashTransactionType::Entry)
                    ->whereDate('occurred_at', $today)
                    ->sum('amount'),
                'newRequests' => ServiceRequest::where('status', ServiceRequestStatus::New)->count(),
            ],
            'recentMovements' => StockMovement::query()
                ->with('product:id,name')
                ->latest()
                ->limit(4)
                ->get(['id', 'product_id', 'type', 'quantity', 'reason', 'created_at']),
            'dailyRepairs' => RepairOrder::query()
                ->with('customer:id,name,phone')
                ->whereDate('created_at', $today)
                ->latest()
                ->limit(8)
                ->get(['id', 'customer_id', 'device_model', 'part_model', 'service_price', 'status', 'created_at']),
            'weeklyMovement' => $weeklyMovement,
        ]);
    }
}
