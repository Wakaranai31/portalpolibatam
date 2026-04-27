<?php

namespace Database\Seeders;

use App\Models\Division;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Create admin user
        User::create([
            'username'  => 'admin',
            'email'     => 'admin@polibatam.ac.id',
            'password'  => Hash::make('password123'),
            'pekerjaan' => 'Administrator',
            'role'      => 'admin',
        ]);

        // Create sample user
        User::create([
            'username'  => 'user',
            'email'     => 'user@polibatam.ac.id',
            'password'  => Hash::make('password123'),
            'pekerjaan' => 'Staff',
            'role'      => 'user',
        ]);

        // Create divisions
        $divisions = [
            ['name' => 'SID - Sistem Informasi dan Data', 'description' => 'Divisi yang mengelola sistem informasi dan data kampus'],
            ['name' => 'SDM - Sumber Daya Manusia', 'description' => 'Divisi yang mengelola kepegawaian dan sumber daya manusia'],
            ['name' => 'Akademik', 'description' => 'Divisi yang mengelola layanan akademik mahasiswa dan dosen'],
            ['name' => 'Keuangan', 'description' => 'Divisi yang mengelola keuangan dan pembayaran'],
            ['name' => 'Sarana Prasarana', 'description' => 'Divisi yang mengelola fasilitas dan infrastruktur kampus'],
            ['name' => 'Kemahasiswaan', 'description' => 'Divisi yang mengelola kegiatan dan layanan kemahasiswaan'],
        ];

        foreach ($divisions as $div) {
            Division::create($div);
        }

        // Create sample services
        $services = [
            ['division_id' => 1, 'name' => 'SIAKAD', 'description' => 'Sistem Informasi Akademik', 'url' => 'https://siakad.polibatam.ac.id'],
            ['division_id' => 1, 'name' => 'E-Learning (LMS)', 'description' => 'Learning Management System Polibatam', 'url' => 'https://lms.polibatam.ac.id'],
            ['division_id' => 1, 'name' => 'SIM Perpustakaan', 'description' => 'Sistem Informasi Perpustakaan', 'url' => 'https://lib.polibatam.ac.id'],
            ['division_id' => 2, 'name' => 'SIMPEG', 'description' => 'Sistem Informasi Manajemen Kepegawaian', 'url' => 'https://simpeg.polibatam.ac.id'],
            ['division_id' => 2, 'name' => 'E-Kinerja', 'description' => 'Sistem Penilaian Kinerja Pegawai', 'url' => 'https://ekinerja.polibatam.ac.id'],
            ['division_id' => 3, 'name' => 'KRS Online', 'description' => 'Kartu Rencana Studi Online', 'url' => 'https://krs.polibatam.ac.id'],
            ['division_id' => 3, 'name' => 'E-Jurnal', 'description' => 'Jurnal Elektronik Polibatam', 'url' => 'https://jurnal.polibatam.ac.id'],
            ['division_id' => 4, 'name' => 'SIM Keuangan', 'description' => 'Sistem Informasi Keuangan', 'url' => 'https://keuangan.polibatam.ac.id'],
            ['division_id' => 4, 'name' => 'E-Billing', 'description' => 'Sistem Pembayaran Online', 'url' => 'https://billing.polibatam.ac.id'],
            ['division_id' => 5, 'name' => 'Booking Ruangan', 'description' => 'Sistem Peminjaman Ruangan', 'url' => 'https://booking.polibatam.ac.id'],
            ['division_id' => 6, 'name' => 'E-Beasiswa', 'description' => 'Portal Informasi Beasiswa', 'url' => 'https://beasiswa.polibatam.ac.id'],
            ['division_id' => 6, 'name' => 'Tracer Study', 'description' => 'Sistem Penelusuran Alumni', 'url' => 'https://tracer.polibatam.ac.id'],
        ];

        foreach ($services as $svc) {
            Service::create($svc);
        }
    }
}
