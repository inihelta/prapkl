<?php

namespace Database\Seeders;

use App\Models\Obat;
use App\Models\Siswa;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        User::create([
            'name' => 'admin',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('password'),
        ]);

        Obat::create([
            "nama_obat" => 'Paracetamol',
            "kategori" => 'Obat Demam',
            "jumlah_stok" => 50,
            "satuan" => 'tablet',
            "tanggal_kadaluarsa" => Carbon::parse('2080-01-01')->toDateTimeString()
        ]);
        Obat::create([
            "nama_obat" => 'Antasida',
            "kategori" => 'Obat Maag',
            "jumlah_stok" => 30,
            "satuan" => 'tablet',
            "tanggal_kadaluarsa" => Carbon::parse('2080-05-01')->toDateTimeString()
        ]);
        Obat::create([
            "nama_obat" => 'Plester Luka',
            "kategori" => 'Perlengkapan P3K',
            "jumlah_stok" => 100,
            "satuan" => 'pcs',
            "tanggal_kadaluarsa" => Carbon::parse('2080-07-01')->toDateTimeString()
        ]);


        Siswa::create([
            "nama" => 'Ahmad Fauzan',
            "kelas" => 'XI-1',
            "jurusan" => 'PPLG',
            "jenis_kelamin" => 'L',
            "no_hp" => "081234567891",
        ]);

        Siswa::create([
            "nama" => 'Rizky Pratama ',
            "kelas" => 'XI-2',
            "jurusan" => 'PPLG',
            "jenis_kelamin" => 'L',
            "no_hp" => "081234567892",
        ]);

        Siswa::create([
            "nama" => 'Dinda Putri',
            "kelas" => 'XI-1',
            "jurusan" => 'PPLG',
            "jenis_kelamin" => 'P',
            "no_hp" => "081234567893",
        ]);
    }
}
