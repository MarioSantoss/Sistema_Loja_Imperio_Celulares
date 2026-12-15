<?php

namespace App\Http\Controllers;

use App\CashTransactionType;
use App\Http\Requests\StoreSaleRequest;
use App\Models\Customer;
use App\Models\Product;
use App\Models\Sale;
use App\StockMovementType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class SaleController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('manage-store');

        return Inertia::render('sales/index', [
            'customers' => Customer::query()->orderBy('name')->get(['id', 'name', 'phone']),
            'products' => Product::query()->where('stock', '>', 0)->orderBy('name')->get(['id', 'name', 'brand', 'sale_price', 'stock']),
            'sales' => Sale::query()
                ->with('customer:id,name', 'items:id,sale_id,product_id,quantity,subtotal', 'items.product:id,name')
                ->latest()
                ->paginate(10),
            'summary' => [
                'todayTotal' => Sale::whereDate('created_at', today())->sum('total'),
                'todayCount' => Sale::whereDate('created_at', today())->count(),
            ],
        ]);
    }

    public function store(StoreSaleRequest $request): RedirectResponse
    {
        $sale = DB::transaction(function () use ($request): Sale {
            $data = $request->validated();
            $requestedItems = $request->items();
            $productIds = array_column($requestedItems, 'product_id');
            $products = Product::query()->whereKey($productIds)->lockForUpdate()->get()->keyBy('id');
            $subtotal = 0.0;
            $items = [];

            foreach ($requestedItems as $item) {
                $product = $products->get($item['product_id']);

                if ($product === null) {
                    throw ValidationException::withMessages(['items' => 'Um dos produtos não está mais disponível.']);
                }

                $quantity = $item['quantity'];

                if ($quantity > $product->stock) {
                    throw ValidationException::withMessages([
                        'items' => "Estoque insuficiente para {$product->name}. Disponível: {$product->stock}.",
                    ]);
                }

                $itemSubtotal = round((float) $product->sale_price * $quantity, 2);
                $subtotal += $itemSubtotal;
                $items[] = compact('product', 'quantity', 'itemSubtotal');
            }

            $discount = round((float) ($data['discount'] ?? 0), 2);

            if ($discount > $subtotal) {
                throw ValidationException::withMessages(['discount' => 'O desconto não pode ser maior que o subtotal.']);
            }

            $sale = Sale::create([
                'customer_id' => $data['customer_id'] ?? null,
                'user_id' => $request->user()->id,
                'payment_method' => $data['payment_method'],
                'subtotal' => $subtotal,
                'discount' => $discount,
                'total' => $subtotal - $discount,
                'notes' => $data['notes'] ?? null,
            ]);

            foreach ($items as $item) {
                $product = $item['product'];
                $quantity = $item['quantity'];

                $sale->items()->create([
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'unit_price' => $product->sale_price,
                    'subtotal' => $item['itemSubtotal'],
                ]);
                $product->decrement('stock', $quantity);
                $product->movements()->create([
                    'user_id' => $request->user()->id,
                    'type' => StockMovementType::Exit,
                    'quantity' => $quantity,
                    'reason' => "Venda #{$sale->id}",
                ]);
            }

            $sale->cashTransaction()->create([
                'user_id' => $request->user()->id,
                'type' => CashTransactionType::Entry,
                'category' => 'venda',
                'description' => "Venda #{$sale->id}",
                'amount' => $sale->total,
                'payment_method' => $sale->payment_method,
                'occurred_at' => now(),
            ]);

            return $sale;
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Venda registrada e estoque atualizado.']);

        return to_route('sales.show', $sale);
    }

    public function show(Sale $sale): Response
    {
        Gate::authorize('manage-store');
        $sale->load('customer:id,name,phone', 'items.product:id,name,brand', 'user:id,name');

        return Inertia::render('sales/show', ['sale' => $sale]);
    }
}
