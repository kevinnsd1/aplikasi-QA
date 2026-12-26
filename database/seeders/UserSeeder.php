<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin QA Vero',
                'email' => 'admin@vero.test',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Raka Pratama',
                'email' => 'raka.pratama@vero.test',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Nadia Putri',
                'email' => 'nadia.putri@vero.test',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Dimas Saputra',
                'email' => 'dimas.saputra@vero.test',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Ayu Lestari',
                'email' => 'ayu.lestari@vero.test',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Fajar Nugroho',
                'email' => 'fajar.nugroho@vero.test',
                'password' => Hash::make('password'),
            ],
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                [
                    'name' => $user['name'],
                    'password' => $user['password'],
                    'email_verified_at' => now(),
                ],
            );
        }
    }
}

