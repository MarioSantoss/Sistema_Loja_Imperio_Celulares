<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('manage-owner');
        $search = $request->string('search')->trim()->toString();

        $users = User::query()
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('users/index', [
            'users' => $users,
            'search' => $search,
            'roles' => [
                ['value' => 'proprietario', 'label' => 'Proprietário'],
                ['value' => 'gerente', 'label' => 'Gerente'],
                ['value' => 'atendente', 'label' => 'Atendente'],
            ],
        ]);
    }

    public function store(StoreUserRequest $request): RedirectResponse
    {
        $data = $request->validated();
        User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
            'role' => $data['role'],
            'email_verified_at' => now(),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuário criado com sucesso.']);

        return to_route('users.index');
    }

    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $data = $request->validated();

        if ($user->role === 'proprietario' && $data['role'] !== 'proprietario') {
            $ownerCount = User::where('role', 'proprietario')->count();

            if ($ownerCount <= 1) {
                throw ValidationException::withMessages([
                    'role' => 'É necessário manter pelo menos um proprietário ativo.',
                ]);
            }
        }

        $updates = [
            'name' => $data['name'],
            'email' => $data['email'],
            'role' => $data['role'],
        ];

        if (! empty($data['password'])) {
            $updates['password'] = $data['password'];
        }

        $user->update($updates);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuário atualizado com sucesso.']);

        return to_route('users.index');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        Gate::authorize('manage-owner');

        if ($request->user()->is($user)) {
            throw ValidationException::withMessages([
                'user' => 'Você não pode excluir sua própria conta.',
            ]);
        }

        if ($user->role === 'proprietario' && User::where('role', 'proprietario')->count() <= 1) {
            throw ValidationException::withMessages([
                'user' => 'Não é possível excluir o último proprietário.',
            ]);
        }

        $user->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuário removido com sucesso.']);

        return to_route('users.index');
    }
}
