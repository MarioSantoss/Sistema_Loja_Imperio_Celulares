<?php

namespace Database\Factories;

use App\Models\Customer;
use App\Models\RepairOrder;
use App\Models\User;
use App\RepairOrderStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<RepairOrder>
 */
class RepairOrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'customer_id' => Customer::factory(),
            'user_id' => User::factory(),
            'device_brand' => fake()->randomElement(['Apple', 'Samsung', 'Motorola', 'Xiaomi']),
            'device_model' => fake()->randomElement(['iPhone 13', 'Galaxy S24', 'Moto G84', 'Redmi Note 13']),
            'imei' => fake()->optional()->numerify('###############'),
            'reported_issue' => fake()->sentence(8),
            'service_price' => fake()->randomFloat(2, 80, 1500),
            'status' => RepairOrderStatus::Waiting,
            'estimated_completion_at' => now()->addHours(2),
        ];
    }
}
