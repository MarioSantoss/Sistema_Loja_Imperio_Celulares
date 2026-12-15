<?php

namespace App\Models;

use App\CashTransactionType;
use App\PaymentMethod;
use Database\Factories\CashTransactionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $user_id
 * @property int|null $source_id
 * @property string|null $source_type
 * @property CashTransactionType $type
 * @property string $category
 * @property string $description
 * @property string $amount
 * @property PaymentMethod|null $payment_method
 * @property Carbon $occurred_at
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
#[Fillable([
    'user_id',
    'source_id',
    'source_type',
    'type',
    'category',
    'description',
    'amount',
    'payment_method',
    'occurred_at',
])]
class CashTransaction extends Model
{
    /** @use HasFactory<CashTransactionFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'type' => CashTransactionType::class,
            'amount' => 'decimal:2',
            'payment_method' => PaymentMethod::class,
            'occurred_at' => 'datetime',
        ];
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return MorphTo<Model, $this> */
    public function source(): MorphTo
    {
        return $this->morphTo();
    }
}
