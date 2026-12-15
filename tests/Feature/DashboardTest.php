<?php

use App\Models\User;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('administrators can visit the dashboard', function () {
    $user = User::factory()->create(['role' => 'proprietario']);
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});

test('managers can visit the dashboard', function () {
    $manager = User::factory()->create(['role' => 'gerente']);

    $this->actingAs($manager)
        ->get(route('dashboard'))
        ->assertOk();
});

test('attendants are redirected from the dashboard to repairs', function () {
    $user = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertRedirect(route('repairs.index'));
});
