<?php

use App\Models\Sale;
use App\Models\User;

it('allows the owner to open reports', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)
        ->get(route('reports.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('reports/index')
            ->has('summary')
            ->has('period'));
});

it('allows managers to open reports', function () {
    $manager = User::factory()->create(['role' => 'gerente']);

    $this->actingAs($manager)
        ->get(route('reports.index'))
        ->assertOk();
});

it('forbids attendants from opening reports', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($attendant)
        ->get(route('reports.index'))
        ->assertForbidden();
});

it('exports sales as csv for the owner', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);
    Sale::factory()->create([
        'subtotal' => 250,
        'discount' => 25,
        'total' => 225,
    ]);

    $response = $this->actingAs($owner)->get(route('reports.csv', [
        'report' => 'sales',
        'from' => '2020-01-01',
        'to' => now()->toDateString(),
    ]));

    $response->assertOk();
    expect($response->headers->get('content-type'))->toContain('text/csv')
        ->and($response->headers->get('content-disposition'))->toContain('sales-');
});

it('renders a printable report for saving as pdf', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)
        ->get(route('reports.print', [
            'report' => 'stock',
            'from' => '2020-01-01',
            'to' => now()->toDateString(),
        ]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('reports/print')
            ->where('title', 'Relatório de estoque baixo'));
});
