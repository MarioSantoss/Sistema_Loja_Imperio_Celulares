<?php

use App\Models\ServiceRequest;
use App\Models\User;

it('allows a visitor to send a self-service request', function () {
    $this->post(route('self-service.store'), [
        'name' => 'Maria Silva',
        'phone' => '11988887777',
        'email' => 'maria@example.com',
        'type' => 'assistencia',
        'message' => 'Meu celular caiu e a tela parou de funcionar.',
    ])->assertRedirect(route('self-service.create'));

    $this->assertDatabaseHas('service_requests', [
        'name' => 'Maria Silva',
        'phone' => '11988887777',
        'type' => 'assistencia',
        'status' => 'novo',
    ]);
});

it('validates the public self-service form', function () {
    $this->post(route('self-service.store'), [])->assertSessionHasErrors([
        'name',
        'phone',
        'type',
        'message',
    ]);

    expect(ServiceRequest::count())->toBe(0);
});

it('allows an administrator to move a request to contacted', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);
    $request = ServiceRequest::factory()->create();

    $this->actingAs($owner)
        ->patch(route('service-requests.update', $request), [
            'status' => 'em_contato',
            'notes' => 'Ligação realizada.',
        ])
        ->assertRedirect(route('service-requests.index'));

    expect($request->fresh()->status->value)->toBe('em_contato')
        ->and($request->fresh()->contacted_at)->not->toBeNull();
});

it('forbids attendants from managing public requests', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($attendant)
        ->get(route('service-requests.index'))
        ->assertForbidden();
});
