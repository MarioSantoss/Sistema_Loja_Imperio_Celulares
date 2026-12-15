<?php

use App\Models\CashTransaction;
use App\Models\Product;
use App\Models\Sale;
use App\Models\StockMovement;
use App\Models\User;

it('records a sale, reduces stock and enters cash in one operation', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);
    $product = Product::factory()->create([
        'name' => 'Capa Premium',
        'sale_price' => '80.00',
        'stock' => 5,
    ]);

    $response = $this->actingAs($owner)->post(route('sales.store'), [
        'payment_method' => 'pix',
        'discount' => '10.00',
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
    ]);

    $sale = Sale::firstOrFail();
    $response->assertRedirect(route('sales.show', $sale));
    expect($sale->subtotal)->toBe('160.00')
        ->and($sale->total)->toBe('150.00')
        ->and($product->fresh()->stock)->toBe(3);

    $this->assertDatabaseHas('sale_items', [
        'sale_id' => $sale->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'unit_price' => 80,
        'subtotal' => 160,
    ]);
    $this->assertDatabaseHas('stock_movements', [
        'product_id' => $product->id,
        'type' => 'Saída',
        'quantity' => 2,
        'reason' => "Venda #{$sale->id}",
    ]);
    $this->assertDatabaseHas('cash_transactions', [
        'source_id' => $sale->id,
        'source_type' => Sale::class,
        'type' => 'entrada',
        'amount' => 150,
        'payment_method' => 'pix',
    ]);
});

it('rejects a sale above available stock without partial records', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);
    $product = Product::factory()->create(['stock' => 1]);

    $this->actingAs($owner)->post(route('sales.store'), [
        'payment_method' => 'dinheiro',
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
    ])->assertSessionHasErrors('items');

    expect($product->fresh()->stock)->toBe(1)
        ->and(Sale::count())->toBe(0)
        ->and(StockMovement::count())->toBe(0)
        ->and(CashTransaction::count())->toBe(0);
});

it('forbids attendants from registering sales', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);
    $product = Product::factory()->create();

    $this->actingAs($attendant)->post(route('sales.store'), [
        'payment_method' => 'dinheiro',
        'items' => [
            ['product_id' => $product->id, 'quantity' => 1],
        ],
    ])->assertForbidden();
});

it('allows managers to register sales', function () {
    $manager = User::factory()->create(['role' => 'gerente']);
    $product = Product::factory()->create(['stock' => 3, 'sale_price' => '50.00']);

    $this->actingAs($manager)->post(route('sales.store'), [
        'payment_method' => 'pix',
        'items' => [
            ['product_id' => $product->id, 'quantity' => 1],
        ],
    ])->assertRedirect();

    expect($product->fresh()->stock)->toBe(2)
        ->and(Sale::count())->toBe(1);
});
