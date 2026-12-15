<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreServiceRequestRequest;
use App\Http\Requests\UpdateServiceRequestRequest;
use App\Models\ServiceRequest;
use App\ServiceRequestStatus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ServiceRequestController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('self-service');
    }

    public function index(): Response
    {
        Gate::authorize('manage-store');

        return Inertia::render('service-requests/index', [
            'requests' => ServiceRequest::query()->latest()->paginate(12),
            'newCount' => ServiceRequest::where('status', ServiceRequestStatus::New)->count(),
        ]);
    }

    public function store(StoreServiceRequestRequest $request): RedirectResponse
    {
        ServiceRequest::create($request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Solicitação enviada. A loja entrará em contato pelo telefone informado.',
        ]);

        return to_route('self-service.create');
    }

    public function update(UpdateServiceRequestRequest $request, ServiceRequest $serviceRequest): RedirectResponse
    {
        $data = $request->validated();
        $status = ServiceRequestStatus::from($data['status']);

        if ($status === ServiceRequestStatus::Contacted && $serviceRequest->contacted_at === null) {
            $data['contacted_at'] = now();
        }

        if ($status === ServiceRequestStatus::Completed && $serviceRequest->completed_at === null) {
            $data['completed_at'] = now();
        }

        $serviceRequest->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Solicitação atualizada.']);

        return to_route('service-requests.index');
    }
}
