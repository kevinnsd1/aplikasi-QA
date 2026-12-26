<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'code' => 'cat-1',
                'name' => 'Web Internal',
                'description' => 'Aplikasi web operasional internal',
            ],
            [
                'code' => 'cat-2',
                'name' => 'Mobile App',
                'description' => 'Aplikasi Android & iOS',
            ],
            [
                'code' => 'cat-3',
                'name' => 'E-Commerce',
                'description' => 'Platform toko online & transaksi',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['code' => $category['code']],
                [
                    'name' => $category['name'],
                    'description' => $category['description'],
                ],
            );
        }
    }
}

