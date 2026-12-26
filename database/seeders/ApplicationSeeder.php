<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ApplicationSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::pluck('id', 'code');

        $applications = [
            [
                'code' => 'APP-01',
                'category_code' => 'cat-1',
                'name' => 'Portal Akademik FIT',
                'description' => 'Sistem informasi mahasiswa & dosen',
                'pic' => 'Raka Pratama',
            ],
            [
                'code' => 'APP-02',
                'category_code' => 'cat-2',
                'name' => 'Sistem Presensi Mobile',
                'description' => 'Absensi berbasis GPS',
                'pic' => 'Nadia Putri',
            ],
            [
                'code' => 'APP-03',
                'category_code' => 'cat-3',
                'name' => 'E-Commerce AWH Store',
                'description' => 'Toko online dan manajemen pesanan',
                'pic' => 'Dimas Saputra',
            ],
            [
                'code' => 'APP-04',
                'category_code' => 'cat-1',
                'name' => 'Dashboard Keuangan Internal',
                'description' => 'Rekap dan pelaporan keuangan',
                'pic' => 'Ayu Lestari',
            ],
            [
                'code' => 'APP-05',
                'category_code' => 'cat-1',
                'name' => 'Aplikasi Helpdesk Tiket',
                'description' => 'Pengelolaan tiket kendala dan dukungan pengguna',
                'pic' => 'Fajar Nugroho',
            ],
        ];

        foreach ($applications as $app) {
            Application::updateOrCreate(
                ['code' => $app['code']],
                [
                    'category_id' => $categories[$app['category_code']],
                    'name' => $app['name'],
                    'description' => $app['description'],
                    'pic' => $app['pic'],
                ],
            );
        }
    }
}

