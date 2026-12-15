<?php

use App\Models\Product;

it('shows available products in the public catalog', function () {
    Product::factory()->create([
        'name' => 'Galaxy Catálogo',
        'brand' => 'Samsung',
        'cost_price' => '100.00',
        'sale_price' => '300.00',
        'stock' => 3,
    ]);
    Product::factory()->create([
        'name' => 'Produto Esgotado',
        'stock' => 0,
    ]);

    $this->get(route('catalog.index', ['search' => 'Catálogo']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('catalog/index')
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Galaxy Catálogo')
            ->missing('products.data.0.cost_price'));
});

it('shows a public product detail without internal cost', function () {
    $product = Product::factory()->create([
        'name' => 'Moto Público',
        'sale_price' => '900.00',
        'cost_price' => '600.00',
        'stock' => 2,
    ]);

    $this->get(route('catalog.show', $product))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('catalog/show')
            ->where('product.name', 'Moto Público')
            ->missing('product.cost_price'));
});

it('returns not found for an out of stock catalog product', function () {
    $product = Product::factory()->create(['stock' => 0]);

    $this->get(route('catalog.show', $product))
        ->assertNotFound();
});
