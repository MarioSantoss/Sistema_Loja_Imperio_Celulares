<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $ownerEmail = config('imperio.owner.email');
        $ownerPassword = config('imperio.owner.password');

        if (is_string($ownerEmail) && $ownerEmail !== '' && is_string($ownerPassword) && $ownerPassword !== '') {
            User::updateOrCreate(
                ['email' => $ownerEmail],
                [
                    'name' => config('imperio.owner.name'),
                    'role' => 'proprietario',
                    'password' => $ownerPassword,
                    'email_verified_at' => now(),
                ],
            );
        }
    }
}
