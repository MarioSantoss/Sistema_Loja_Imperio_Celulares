<?php

namespace Database\Factories;

use App\CashTransactionType;
use App\Models\CashTransaction;
use App\Models\User;
use App\PaymentMethod;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CashTransaction>
 */
class CashTransactionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'type' => CashTransactionType::Entry,
            'category' => 'venda',
            'description' => 'Venda balcão',
            'amount' => 100,
            'payment_method' => PaymentMethod::Pix,
            'occurred_at' => now(),
        ];
    }
}
