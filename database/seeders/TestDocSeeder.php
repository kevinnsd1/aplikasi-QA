<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\TestDoc;
use Illuminate\Database\Seeder;

class TestDocSeeder extends Seeder
{
    public function run(): void
    {
        $apps = Application::pluck('id', 'code');

        $testDocs = [
            [
                'code' => 'TC-001',
                'app_code' => 'APP-01',
                'feature' => 'Fitur Login & Logout',
                'steps' => "1. Buka halaman /login\n2. Masukkan email & password valid\n3. Klik tombol Log In lalu klik Keluar",
                'expected_result' => 'User berhasil masuk ke dashboard dan dapat logout kembali ke halaman login.',
                'actual_result' => 'Berjalan sesuai harapan tanpa error.',
                'status' => 'Pass',
                'tested_at' => '2026-12-23',
            ],
            [
                'code' => 'TC-002',
                'app_code' => 'APP-01',
                'feature' => 'Upload Foto Profil > 2MB',
                'steps' => "1. Masuk ke menu Profil\n2. Pilih file gambar berukuran 3.5MB\n3. Klik Simpan Perubahan",
                'expected_result' => 'Muncul pesan validasi ukuran file maksimal 2MB.',
                'actual_result' => 'Halaman menampilkan Error 500 Internal Server Error.',
                'status' => 'Fail',
                'tested_at' => '2026-12-24',
            ],
            [
                'code' => 'TC-003',
                'app_code' => 'APP-02',
                'feature' => 'Presensi GPS Android 14',
                'steps' => "1. Aktifkan lokasi perangkat\n2. Buka halaman Presensi\n3. Tekan tombol Check-In",
                'expected_result' => 'Koordinat lokasi terkunci otomatis dalam < 5 detik.',
                'actual_result' => 'Loading terus menerus dan koordinat tidak terbaca.',
                'status' => 'Fail',
                'tested_at' => '2026-12-24',
            ],
            [
                'code' => 'TC-004',
                'app_code' => 'APP-03',
                'feature' => 'Pendaftaran Akun Pembeli',
                'steps' => "1. Buka halaman Register\n2. Isi nama, email, dan password\n3. Klik Daftar",
                'expected_result' => 'Akun tersimpan dan email verifikasi terkirim.',
                'actual_result' => 'Akun berhasil dibuat dan email verifikasi masuk.',
                'status' => 'Pass',
                'tested_at' => '2026-12-22',
            ],
            [
                'code' => 'TC-005',
                'app_code' => 'APP-04',
                'feature' => 'Export Rekap Keuangan Bulanan ke CSV',
                'steps' => "1. Buka halaman Laporan Bulanan\n2. Pilih periode Desember 2026\n3. Klik tombol Export CSV",
                'expected_result' => 'Total nominal di file CSV sama dengan ringkasan di layar.',
                'actual_result' => 'Selisih pembulatan pada baris potongan pajak.',
                'status' => 'Fail',
                'tested_at' => '2026-12-24',
            ],
            [
                'code' => 'TC-006',
                'app_code' => 'APP-05',
                'feature' => 'Pembuatan Tiket Helpdesk Baru',
                'steps' => "1. Klik Buat Tiket\n2. Isi subjek, kategori, dan deskripsi kendala\n3. Klik Kirim Tiket",
                'expected_result' => 'Tiket baru tersimpan dengan nomor antrian otomatis.',
                'actual_result' => 'Tiket berhasil dibuat dan muncul di daftar antrian.',
                'status' => 'Pass',
                'tested_at' => '2026-12-23',
            ],
        ];

        foreach ($testDocs as $doc) {
            TestDoc::updateOrCreate(
                ['code' => $doc['code']],
                [
                    'application_id' => $apps[$doc['app_code']],
                    'feature' => $doc['feature'],
                    'steps' => $doc['steps'],
                    'expected_result' => $doc['expected_result'],
                    'actual_result' => $doc['actual_result'],
                    'status' => $doc['status'],
                    'tested_at' => $doc['tested_at'],
                ],
            );
        }
    }
}

