<?php

namespace App\Http\Requests;

use App\PaymentMethod;
use App\RepairOrderStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class UpdateRepairOrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $repairOrder = $this->route('repair_order');

        return $repairOrder !== null && ($this->user()?->can('update', $repairOrder) ?? false);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', new Enum(RepairOrderStatus::class)],
            'service_performed' => ['nullable', 'string', 'max:5000', 'required_if:status,pronto,entregue'],
            'part_model' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:5000'],
            'payment_method' => ['nullable', new Enum(PaymentMethod::class), 'required_if:status,entregue'],
            'mark_notified' => ['sometimes', 'boolean'],
        ];
    }
}
