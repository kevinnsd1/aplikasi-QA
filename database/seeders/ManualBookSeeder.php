<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\ManualBook;
use Illuminate\Database\Seeder;

class ManualBookSeeder extends Seeder
{
    public function run(): void
    {
        $apps = Application::pluck('id', 'code');

        $manualBooks = [
            [
                'code' => 'MB-001',
                'app_code' => 'APP-01',
                'title' => 'Panduan Pengguna Portal Akademik FIT',
                'description' => 'Buku panduan lengkap penggunaan fitur KRS, jadwal kuliah, dan pengelolaan nilai mahasiswa & dosen.',
                'version' => 'v2.1',
                'updated_date' => '2026-12-20',
                'pdf_name' => 'Manual-Book-Portal-Akademik-FIT-v2.1.pdf',
            ],
            [
                'code' => 'MB-002',
                'app_code' => 'APP-02',
                'title' => 'Panduan Presensi Mobile Android & iOS',
                'description' => 'Langkah instalasi, aktivasi GPS, cara melakukan check-in/check-out, serta pengajuan izin.',
                'version' => 'v1.4',
                'updated_date' => '2026-12-22',
                'pdf_name' => 'Manual-Book-Presensi-Mobile-v1.4.pdf',
            ],
            [
                'code' => 'MB-003',
                'app_code' => 'APP-03',
                'title' => 'Manual Admin E-Commerce AWH Store',
                'description' => 'Panduan manajemen produk, kode voucher diskon, proses checkout, dan rekap pesanan pelanggan.',
                'version' => 'v3.0',
                'updated_date' => '2026-12-24',
                'pdf_name' => 'Manual-Book-AWH-Store-v3.0.pdf',
            ],
            [
                'code' => 'MB-004',
                'app_code' => 'APP-04',
                'title' => 'Panduan Operasional Dashboard Keuangan Internal',
                'description' => 'Prosedur input transaksi, rekonsiliasi bulanan, dan export laporan keuangan.',
                'version' => 'v1.2',
                'updated_date' => '2026-12-21',
                'pdf_name' => 'Manual-Book-Dashboard-Keuangan-v1.2.pdf',
            ],
            [
                'code' => 'MB-005',
                'app_code' => 'APP-05',
                'title' => 'Panduan Agent Aplikasi Helpdesk Tiket',
                'description' => 'Alur penanganan tiket masuk, eskalasi prioritas, dan pemantauan SLA.',
                'version' => 'v1.0',
                'updated_date' => '2026-12-19',
                'pdf_name' => 'Manual-Book-Helpdesk-Tiket-v1.0.pdf',
            ],
        ];

        foreach ($manualBooks as $book) {
            ManualBook::updateOrCreate(
                ['code' => $book['code']],
                [
                    'application_id' => $apps[$book['app_code']],
                    'title' => $book['title'],
                    'description' => $book['description'],
                    'version' => $book['version'],
                    'updated_date' => $book['updated_date'],
                    'pdf_name' => $book['pdf_name'],
                ],
            );
        }
    }
}

