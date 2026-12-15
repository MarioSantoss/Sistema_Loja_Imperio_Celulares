<?php

namespace App\Http\Controllers;

use App\CashTransactionType;
use App\Http\Requests\StoreRepairOrderRequest;
use App\Http\Requests\UpdateRepairOrderRequest;
use App\Models\Customer;
use App\Models\RepairOrder;
use App\RepairOrderStatus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RepairOrderController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', RepairOrder::class);
        $search = $request->string('search')->trim()->toString();
        $status = $request->string('status')->trim()->toString();

        $repairOrders = RepairOrder::query()
            ->with('customer:id,name,phone')
            ->when(! $request->user()->hasStoreAccess(), fn ($query) => $query->whereBelongsTo($request->user()))
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('device_model', 'like', "%{$search}%")
                        ->orWhere('device_brand', 'like', "%{$search}%")
                        ->orWhere('imei', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn ($customer) => $customer
                            ->where('name', 'like', "%{$search}%")
                            ->orWhere('phone', 'like', "%{$search}%"));
                });
            })
            ->when($status !== '', fn ($query) => $query->where('status', $status))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('repairs/index', [
            'repairOrders' => $repairOrders,
            'filters' => ['search' => $search, 'status' => $status],
            'statuses' => array_map(fn (RepairOrderStatus $status): string => $status->value, RepairOrderStatus::cases()),
            'metrics' => [
                'open' => RepairOrder::query()
                    ->when(! $request->user()->hasStoreAccess(), fn ($query) => $query->whereBelongsTo($request->user()))
                    ->whereIn('status', [RepairOrderStatus::Waiting, RepairOrderStatus::InProgress])
                    ->count(),
                'ready' => RepairOrder::query()
                    ->when(! $request->user()->hasStoreAccess(), fn ($query) => $query->whereBelongsTo($request->user()))
                    ->where('status', RepairOrderStatus::Ready)
                    ->count(),
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        Gate::authorize('create', RepairOrder::class);

        return Inertia::render('repairs/create', [
            'customers' => Customer::query()->orderBy('name')->get(['id', 'name', 'phone']),
        ]);
    }

    public function store(StoreRepairOrderRequest $request): RedirectResponse
    {
        $repairOrder = DB::transaction(function () use ($request): RepairOrder {
            $data = $request->validated();
            $customerId = $data['customer_id'] ?? null;

            if ($customerId === null) {
                $customerId = Customer::query()->firstOrCreate(
                    ['phone' => $data['customer_phone']],
                    ['name' => $data['customer_name'], 'email' => $data['customer_email'] ?? null],
                )->id;
            }

            return RepairOrder::create([
                'customer_id' => $customerId,
                'user_id' => $request->user()->id,
                'device_brand' => $data['device_brand'],
                'device_model' => $data['device_model'],
                'imei' => $data['imei'] ?? null,
                'reported_issue' => $data['reported_issue'],
                'service_price' => $data['service_price'],
                'estimated_completion_at' => $data['estimated_completion_at'] ?? null,
                'notes' => $data['notes'] ?? null,
            ]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Assistência registrada com sucesso.']);

        return to_route('repairs.show', $repairOrder);
    }

    public function show(RepairOrder $repairOrder): Response
    {
        Gate::authorize('view', $repairOrder);
        $repairOrder->load('customer:id,name,phone,email', 'user:id,name');

        return Inertia::render('repairs/show', [
            'repairOrder' => $repairOrder,
            'statuses' => array_map(fn (RepairOrderStatus $status): string => $status->value, RepairOrderStatus::cases()),
        ]);
    }

    public function update(UpdateRepairOrderRequest $request, RepairOrder $repairOrder): RedirectResponse
    {
        DB::transaction(function () use ($request, $repairOrder): void {
            $repairOrder = RepairOrder::query()->lockForUpdate()->findOrFail($repairOrder->id);
            Gate::authorize('update', $repairOrder);

            $data = $request->validated();
            $status = RepairOrderStatus::from($data['status']);

            if ($status === RepairOrderStatus::Ready && $repairOrder->status === RepairOrderStatus::Delivered) {
                throw ValidationException::withMessages([
                    'status' => 'Uma assistência entregue não pode retornar para pronta.',
                ]);
            }

            $updates = [
                'status' => $status,
                'service_performed' => $data['service_performed'] ?? $repairOrder->service_performed,
                'part_model' => $data['part_model'] ?? $repairOrder->part_model,
                'notes' => $data['notes'] ?? $repairOrder->notes,
            ];

            if (in_array($status, [RepairOrderStatus::Ready, RepairOrderStatus::Delivered], true)) {
                $updates['ready_at'] = $repairOrder->ready_at ?? now();
                $updates['warranty_ends_at'] = $repairOrder->warranty_ends_at ?? now()->addMonths(2)->toDateString();
            }

            if ($data['mark_notified'] ?? false) {
                $updates['notified_at'] = now();
            }

            if ($status === RepairOrderStatus::Delivered) {
                $updates['delivered_at'] = $repairOrder->delivered_at ?? now();
                $updates['paid_at'] = $repairOrder->paid_at ?? now();
                $updates['payment_method'] = $data['payment_method'];

                if (! $repairOrder->cashTransaction()->exists()) {
                    $repairOrder->cashTransaction()->create([
                        'user_id' => $request->user()->id,
                        'type' => CashTransactionType::Entry,
                        'category' => 'assistencia',
                        'description' => "Assistência #{$repairOrder->id} - {$repairOrder->device_model}",
                        'amount' => $repairOrder->service_price,
                        'payment_method' => $data['payment_method'],
                        'occurred_at' => now(),
                    ]);
                }
            }

            $repairOrder->update($updates);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Assistência atualizada com sucesso.']);

        return to_route('repairs.show', $repairOrder);
    }
}
