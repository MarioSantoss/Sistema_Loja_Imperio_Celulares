<?php

use App\Models\User;

it('allows the owner to create an attendant', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)->post(route('users.store'), [
        'name' => 'Funcionário Novo',
        'email' => 'funcionario@example.com',
        'password' => 'SenhaForte123!',
        'password_confirmation' => 'SenhaForte123!',
        'role' => 'atendente',
    ])->assertRedirect(route('users.index'));

    $this->assertDatabaseHas('users', [
        'name' => 'Funcionário Novo',
        'email' => 'funcionario@example.com',
        'role' => 'atendente',
    ]);
});

it('forbids attendants from managing users', function () {
    $attendant = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($attendant)
        ->get(route('users.index'))
        ->assertForbidden();
});

it('forbids managers from managing users', function () {
    $manager = User::factory()->create(['role' => 'gerente']);

    $this->actingAs($manager)
        ->get(route('users.index'))
        ->assertForbidden();
});

it('allows the owner to create a manager', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)->post(route('users.store'), [
        'name' => 'Gerente Novo',
        'email' => 'gerente@example.com',
        'password' => 'SenhaForte123!',
        'password_confirmation' => 'SenhaForte123!',
        'role' => 'gerente',
    ])->assertRedirect(route('users.index'));

    $this->assertDatabaseHas('users', [
        'email' => 'gerente@example.com',
        'role' => 'gerente',
    ]);
});

it('allows the owner to update a user name and role', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);
    $attendant = User::factory()->create(['role' => 'atendente']);

    $this->actingAs($owner)->patch(route('users.update', $attendant), [
        'name' => 'Atendente Atualizado',
        'email' => $attendant->email,
        'password' => null,
        'role' => 'proprietario',
    ])->assertRedirect(route('users.index'));

    expect($attendant->fresh()->name)->toBe('Atendente Atualizado')
        ->and($attendant->fresh()->role)->toBe('proprietario');
});

it('does not allow the last owner to be demoted', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)->patch(route('users.update', $owner), [
        'name' => $owner->name,
        'email' => $owner->email,
        'password' => null,
        'role' => 'atendente',
    ])->assertSessionHasErrors('role');

    expect($owner->fresh()->role)->toBe('proprietario');
});

it('does not allow deleting the current owner', function () {
    $owner = User::factory()->create(['role' => 'proprietario']);

    $this->actingAs($owner)
        ->delete(route('users.destroy', $owner))
        ->assertSessionHasErrors('user');

    $this->assertModelExists($owner);
});
