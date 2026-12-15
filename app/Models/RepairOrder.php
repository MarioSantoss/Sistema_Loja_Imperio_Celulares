<?php

namespace App\Models;

use App\PaymentMethod;
use App\RepairOrderStatus;
use Database\Factories\RepairOrderFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $customer_id
 * @property int|null $user_id
 * @property string $device_brand
 * @property string $device_model
 * @property string|null $imei
 * @property string $reported_issue
 * @property string|null $service_performed
 * @property string|null $part_model
 * @property string $service_price
 * @property RepairOrderStatus $status
 * @property Carbon|null $estimated_completion_at
 * @property Carbon|null $ready_at
 * @property Carbon|null $warranty_ends_at
 * @property Carbon|null $notified_at
 * @property Carbon|null $delivered_at
 * @property Carbon|null $paid_at
 * @property PaymentMethod|null $payment_method
 * @property string|null $notes
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
#[Fillable([
    'customer_id',
    'user_id',
    'device_brand',
    'device_model',
    'imei',
    'reported_issue',
    'service_performed',
    'part_model',
    'service_price',
    'status',
    'estimated_completion_at',
    'ready_at',
    'warranty_ends_at',
    'notified_at',
    'delivered_at',
    'paid_at',
    'payment_method',
    'notes',
])]
class RepairOrder extends Model
{
    /** @use HasFactory<RepairOrderFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'service_price' => 'decimal:2',
            'status' => RepairOrderStatus::class,
            'estimated_completion_at' => 'datetime',
            'ready_at' => 'datetime',
            'warranty_ends_at' => 'date',
            'notified_at' => 'datetime',
            'delivered_at' => 'datetime',
            'paid_at' => 'datetime',
            'payment_method' => PaymentMethod::class,
        ];
    }

    /** @return BelongsTo<Customer, $this> */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return MorphOne<CashTransaction, $this> */
    public function cashTransaction(): MorphOne
    {
        return $this->morphOne(CashTransaction::class, 'source');
    }
}
