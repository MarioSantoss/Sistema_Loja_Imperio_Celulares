<?php

namespace App\Http\Controllers;

use App\CashTransactionType;
use App\Http\Requests\StoreCashTransactionRequest;
use App\Models\CashTransaction;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CashTransactionController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('manage-store');

        $todayEntries = CashTransaction::where('type', CashTransactionType::Entry)->whereDate('occurred_at', today())->sum('amount');
        $todayExits = CashTransaction::where('type', CashTransactionType::Exit)->whereDate('occurred_at', today())->sum('amount');

        return Inertia::render('cash/index', [
            'transactions' => CashTransaction::query()->with('user:id,name')->latest('occurred_at')->paginate(15),
            'summary' => [
                'entries' => (float) $todayEntries,
                'exits' => (float) $todayExits,
                'balance' => (float) $todayEntries - (float) $todayExits,
                'allTime' => (float) CashTransaction::where('type', CashTransactionType::Entry)->sum('amount')
                    - (float) CashTransaction::where('type', CashTransactionType::Exit)->sum('amount'),
            ],
        ]);
    }

    public function store(StoreCashTransactionRequest $request): RedirectResponse
    {
        $data = $request->validated();
        CashTransaction::create([
            ...$data,
            'user_id' => $request->user()->id,
            'occurred_at' => $data['occurred_at'] ?? now(),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Lançamento de caixa registrado.']);

        return to_route('cash.index');
    }
}
