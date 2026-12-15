<?php

use App\Models\CashTransaction;
use App\Models\User;

it('registers a manual cash expense for an administrator', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)->post(route('cash.store'), [
        'type' => 'saida',
        'category' => 'despesa',
        'description' => 'Material de embalagem',
        'amount' => '75.50',
        'payment_method' => 'dinheiro',
        'occurred_at' => '2026-12-08 09:30:00',
    ])->assertRedirect(route('cash.index'));

    $this->assertDatabaseHas('cash_transactions', [
        'user_id' => $owner->id,
        'type' => 'saida',
        'category' => 'despesa',
        'amount' => 75.50,
    ]);
});

it('shows calculated daily balance to administrators', function () {
    $this->travelTo('2026-12-08 12:00:00');
    $owner = User::factory()->create(['role' => 'proprietario']);
    CashTransaction::factory()->create(['type' => 'entrada', 'amount' => 250, 'occurred_at' => now()]);
    CashTransaction::factory()->create(['type' => 'saida', 'amount' => 50, 'occurred_at' => now()]);

    $this->actingAs($owner)
        ->get(route('cash.index'))
        ->assertInertia(fn ($page) => $page
            ->component('cash/index')
            ->where('summary.entries', 250)
            ->where('summary.exits', 50)
            ->where('summary.balance', 200));
});
