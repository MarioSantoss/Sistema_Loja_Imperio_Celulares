<?php

use App\Models\CashTransaction;
use App\Models\Customer;
use App\Models\RepairOrder;
use App\Models\User;
use App\RepairOrderStatus;

it('allows an attendant to register a repair for a customer', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);
    $customer = Customer::factory()->create();

    $response = $this->actingAs($attendant)->post(route('repairs.store'), [
        'customer_id' => $customer->id,
        'device_brand' => 'Samsung',
        'device_model' => 'Galaxy S23',
        'reported_issue' => 'Tela sem imagem',
        'service_price' => '450.00',
        'estimated_completion_at' => '2026-12-09 12:00:00',
    ]);

    $repairOrder = RepairOrder::firstOrFail();
    $response->assertRedirect(route('repairs.show', $repairOrder));
    $this->assertModelExists($repairOrder);
    expect($repairOrder->user_id)->toBe($attendant->id)
        ->and($repairOrder->customer_id)->toBe($customer->id)
        ->and($repairOrder->status)->toBe(RepairOrderStatus::Waiting);
});

it('creates a customer while registering a repair', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($attendant)->post(route('repairs.store'), [
        'customer_name' => 'Cliente Novo',
        'customer_phone' => '11999990000',
        'customer_email' => 'novo@example.com',
        'device_brand' => 'Apple',
        'device_model' => 'iPhone 13',
        'reported_issue' => 'Bateria descarrega rapidamente',
        'service_price' => '320.00',
    ])->assertRedirect();

    $this->assertDatabaseHas('customers', [
        'name' => 'Cliente Novo',
        'phone' => '11999990000',
        'email' => 'novo@example.com',
    ]);
    $this->assertDatabaseHas('repair_orders', [
        'device_model' => 'iPhone 13',
        'user_id' => $attendant->id,
    ]);
});

it('prevents an attendant from viewing another attendants repair', function () {
    $owner = User::factory()->create(['role' => 'atendente']);
    $other = User::factory()->create(['role' => 'atendente']);
    $repairOrder = RepairOrder::factory()->create(['user_id' => $owner->id]);

    $this->actingAs($other)
        ->get(route('repairs.show', $repairOrder))
        ->assertForbidden();
});

it('finishes a repair, calculates warranty, records notification and receives payment once', function () {
    $this->travelTo('2026-12-08 10:00:00');
    $owner = User::factory()->create(['role' => 'proprietario']);
    $repairOrder = RepairOrder::factory()->create([
        'user_id' => $owner->id,
        'service_price' => '500.00',
    ]);

    $payload = [
        'status' => 'entregue',
        'service_performed' => 'Troca do conector de carga',
        'part_model' => 'Flex carga G8',
        'payment_method' => 'pix',
        'mark_notified' => true,
    ];

    $this->actingAs($owner)
        ->patch(route('repairs.update', $repairOrder), $payload)
        ->assertRedirect(route('repairs.show', $repairOrder));

    $repairOrder->refresh();
    expect($repairOrder->status)->toBe(RepairOrderStatus::Delivered)
        ->and($repairOrder->warranty_ends_at?->toDateString())->toBe('2027-02-08')
        ->and($repairOrder->notified_at)->not->toBeNull()
        ->and($repairOrder->paid_at)->not->toBeNull();

    $this->assertDatabaseHas('cash_transactions', [
        'source_id' => $repairOrder->id,
        'source_type' => RepairOrder::class,
        'type' => 'entrada',
        'category' => 'assistencia',
        'amount' => 500,
        'payment_method' => 'pix',
    ]);

    $this->actingAs($owner)->patch(route('repairs.update', $repairOrder), $payload);
    expect(CashTransaction::where('source_id', $repairOrder->id)->where('source_type', RepairOrder::class)->count())->toBe(1);
});
