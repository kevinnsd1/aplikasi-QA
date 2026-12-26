<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Bug;
use Illuminate\Database\Seeder;

class BugSeeder extends Seeder
{
    public function run(): void
    {
        $apps = Application::pluck('id', 'code');

        $bugs = [
            // Data awal persis dari QaDataContext.tsx
            [
                'code' => 'BUG-101',
                'app_code' => 'APP-01',
                'title' => 'Tombol cetak KRS tidak merespons di Safari',
                'priority' => 'High',
                'status' => 'In Progress',
                'deadline' => '2026-12-28',
                'created_at' => '2026-12-10 09:15:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-102',
                'app_code' => 'APP-01',
                'title' => 'Error 500 saat upload foto profil > 2MB',
                'priority' => 'Critical',
                'status' => 'Open',
                'deadline' => '2026-12-26',
                'created_at' => '2026-12-12 11:00:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-103',
                'app_code' => 'APP-01',
                'title' => 'Label filter semester terpotong di layar kecil',
                'priority' => 'Low',
                'status' => 'Solved',
                'deadline' => '2026-12-22',
                'created_at' => '2026-12-05 14:20:00',
                'resolved_at' => '2026-12-20 16:45:00',
            ],
            [
                'code' => 'BUG-201',
                'app_code' => 'APP-04',
                'title' => 'Total rekap bulanan tidak sinkron dengan export CSV',
                'priority' => 'Critical',
                'status' => 'Open',
                'deadline' => '2026-12-27',
                'created_at' => '2026-12-14 08:30:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-301',
                'app_code' => 'APP-02',
                'title' => 'GPS gagal mengunci lokasi di Android 14',
                'priority' => 'Critical',
                'status' => 'In Progress',
                'deadline' => '2026-12-26',
                'created_at' => '2026-12-15 10:10:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-401',
                'app_code' => 'APP-03',
                'title' => 'Kode voucher diskon tidak terpotong di halaman checkout',
                'priority' => 'Critical',
                'status' => 'Open',
                'deadline' => '2026-12-25',
                'created_at' => '2026-12-16 13:40:00',
                'resolved_at' => null,
            ],

            // Data historis tambahan (Jul - Des 2026) untuk grafik & tabel Dashboard
            [
                'code' => 'BUG-104',
                'app_code' => 'APP-01',
                'title' => 'Jadwal kuliah bentrok tidak memunculkan peringatan',
                'priority' => 'High',
                'status' => 'Solved',
                'deadline' => '2026-07-20',
                'created_at' => '2026-07-08 09:00:00',
                'resolved_at' => '2026-07-18 15:30:00',
            ],
            [
                'code' => 'BUG-105',
                'app_code' => 'APP-01',
                'title' => 'Pagination daftar mahasiswa reset saat ganti filter prodi',
                'priority' => 'Medium',
                'status' => 'Solved',
                'deadline' => '2026-08-18',
                'created_at' => '2026-08-05 10:20:00',
                'resolved_at' => '2026-08-16 11:10:00',
            ],
            [
                'code' => 'BUG-106',
                'app_code' => 'APP-01',
                'title' => 'Export transkrip nilai PDF memotong kolom IPK',
                'priority' => 'High',
                'status' => 'Solved',
                'deadline' => '2026-09-25',
                'created_at' => '2026-09-12 13:00:00',
                'resolved_at' => '2026-09-22 17:00:00',
            ],
            [
                'code' => 'BUG-202',
                'app_code' => 'APP-04',
                'title' => 'Format mata uang Rupiah tampil tanpa pemisah ribuan di grafik',
                'priority' => 'Low',
                'status' => 'Solved',
                'deadline' => '2026-07-28',
                'created_at' => '2026-07-15 11:30:00',
                'resolved_at' => '2026-07-25 14:00:00',
            ],
            [
                'code' => 'BUG-203',
                'app_code' => 'APP-04',
                'title' => 'Filter rentang tanggal laporan kuartal tidak tersimpan',
                'priority' => 'Medium',
                'status' => 'Solved',
                'deadline' => '2026-10-20',
                'created_at' => '2026-10-06 08:45:00',
                'resolved_at' => '2026-10-19 16:20:00',
            ],
            [
                'code' => 'BUG-302',
                'app_code' => 'APP-02',
                'title' => 'Notifikasi pengingat check-out tidak muncul di iOS 18',
                'priority' => 'High',
                'status' => 'In Progress',
                'deadline' => '2026-12-29',
                'created_at' => '2026-11-18 09:30:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-303',
                'app_code' => 'APP-02',
                'title' => 'Foto selfie presensi terputar 90 derajat pada kamera depan',
                'priority' => 'Medium',
                'status' => 'Solved',
                'deadline' => '2026-09-15',
                'created_at' => '2026-09-03 10:00:00',
                'resolved_at' => '2026-09-14 13:15:00',
            ],
            [
                'code' => 'BUG-304',
                'app_code' => 'APP-02',
                'title' => 'Riwayat izin sakit duplikat saat tombol kirim ditekan dua kali',
                'priority' => 'High',
                'status' => 'Solved',
                'deadline' => '2026-11-12',
                'created_at' => '2026-11-02 15:00:00',
                'resolved_at' => '2026-11-10 17:30:00',
            ],
            [
                'code' => 'BUG-402',
                'app_code' => 'APP-03',
                'title' => 'Stok produk tidak berkurang otomatis setelah pembayaran VA sukses',
                'priority' => 'Critical',
                'status' => 'In Progress',
                'deadline' => '2026-12-27',
                'created_at' => '2026-11-24 14:10:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-403',
                'app_code' => 'APP-03',
                'title' => 'Ongkos kirim tidak terhitung ulang saat ubah alamat tujuan',
                'priority' => 'High',
                'status' => 'Open',
                'deadline' => '2026-12-30',
                'created_at' => '2026-12-08 16:00:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-404',
                'app_code' => 'APP-03',
                'title' => 'Gambar galeri produk gagal zoom di tampilan mobile',
                'priority' => 'Low',
                'status' => 'Solved',
                'deadline' => '2026-08-26',
                'created_at' => '2026-08-14 11:45:00',
                'resolved_at' => '2026-08-24 10:00:00',
            ],
            [
                'code' => 'BUG-501',
                'app_code' => 'APP-05',
                'title' => 'Lampiran file log tiket gagal diunduh oleh agent support',
                'priority' => 'Critical',
                'status' => 'Open',
                'deadline' => '2026-12-28',
                'created_at' => '2026-12-11 09:50:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-502',
                'app_code' => 'APP-05',
                'title' => 'Status SLA tiket tidak berubah menjadi Overdue setelah lewat batas waktu',
                'priority' => 'High',
                'status' => 'In Progress',
                'deadline' => '2026-12-29',
                'created_at' => '2026-11-20 13:20:00',
                'resolved_at' => null,
            ],
            [
                'code' => 'BUG-503',
                'app_code' => 'APP-05',
                'title' => 'Pencarian tiket berdasarkan nomor pelapor tidak mengembalikan hasil',
                'priority' => 'Medium',
                'status' => 'Solved',
                'deadline' => '2026-10-28',
                'created_at' => '2026-10-15 10:05:00',
                'resolved_at' => '2026-10-26 14:40:00',
            ],
        ];

        foreach ($bugs as $bug) {
            $record = Bug::updateOrCreate(
                ['code' => $bug['code']],
                [
                    'application_id' => $apps[$bug['app_code']],
                    'title' => $bug['title'],
                    'priority' => $bug['priority'],
                    'status' => $bug['status'],
                    'deadline' => $bug['deadline'],
                    'resolved_at' => $bug['resolved_at'],
                ],
            );

            $record->timestamps = false;
            $record->created_at = $bug['created_at'];
            $record->updated_at = $bug['resolved_at'] ?? $bug['created_at'];
            $record->save();
        }
    }
}

