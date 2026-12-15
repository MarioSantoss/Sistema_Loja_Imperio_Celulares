<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerRequest;
use App\Http\Requests\UpdateCustomerRequest;
use App\Models\Customer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('manage-store');
        $search = $request->string('search')->trim()->toString();

        $customers = Customer::query()
            ->withCount(['repairOrders', 'sales'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('customers/index', [
            'customers' => $customers,
            'search' => $search,
        ]);
    }

    public function store(StoreCustomerRequest $request): RedirectResponse
    {
        Customer::create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Cliente cadastrado com sucesso.']);

        return to_route('customers.index');
    }

    public function show(Customer $customer): Response
    {
        Gate::authorize('manage-store');

        $customer->load([
            'repairOrders' => fn ($query) => $query->latest(),
            'sales.items.product:id,name',
        ]);

        return Inertia::render('customers/show', ['customer' => $customer]);
    }

    public function update(UpdateCustomerRequest $request, Customer $customer): RedirectResponse
    {
        $customer->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Cliente atualizado com sucesso.']);

        return to_route('customers.show', $customer);
    }

    public function destroy(Customer $customer): RedirectResponse
    {
        Gate::authorize('manage-store');

        if ($customer->repairOrders()->exists()) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'Clientes com assistências registradas não podem ser excluídos.']);

            return back();
        }

        $customer->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Cliente removido com sucesso.']);

        return to_route('customers.index');
    }
}
