<?php

namespace Database\Factories;

use App\Models\ServiceRequest;
use App\ServiceRequestStatus;
use App\ServiceRequestType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ServiceRequest>
 */
class ServiceRequestFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->optional()->safeEmail(),
            'type' => ServiceRequestType::Repair,
            'message' => fake()->sentence(10),
            'status' => ServiceRequestStatus::New,
        ];
    }
}
