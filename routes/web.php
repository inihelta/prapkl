<?php

use App\Http\Controllers\ObatController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SiswaController;
use App\Http\Controllers\KunjunganController;
use App\Http\Controllers\PDFController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', function () {
        $totalKunjunganBulanLalu = \App\Models\Kunjungan::whereMonth('tanggal_kunjungan', now()->subMonth()->month)->count();
        $totalKunjunganBulanIni = \App\Models\Kunjungan::whereMonth('tanggal_kunjungan', now()->month)->count();
        $trend = $totalKunjunganBulanLalu > 0 
            ? round((($totalKunjunganBulanIni - $totalKunjunganBulanLalu) / $totalKunjunganBulanLalu) * 100)
            : ($totalKunjunganBulanIni > 0 ? 100 : 0);
        
        return Inertia::render('Dashboard', [
            'stats' => [
                'total_siswa' => \App\Models\Siswa::count(),
                'total_obat' => \App\Models\Obat::count(),
                'total_kunjungan' => \App\Models\Kunjungan::count(),
                'stok_rendah' => \App\Models\Obat::where('jumlah_stok', '<', 10)->count(),
                'stok_habis' => \App\Models\Obat::where('jumlah_stok', 0)->count(),
                'kunjungan_bulan_ini' => $totalKunjunganBulanIni,
                'kunjungan_hari_ini' => \App\Models\Kunjungan::whereDate('tanggal_kunjungan', today())->count(),
                'kunjungan_trend' => $trend,
            ],
            'kunjungan_terbaru' => \App\Models\Kunjungan::with(['siswa', 'obat'])->latest('tanggal_kunjungan')->limit(5)->get(),
            'obat_habis' => \App\Models\Obat::where('jumlah_stok', '<', 10)->orderBy('jumlah_stok')->limit(5)->get(),
        ]);
    })->name('dashboard');
    Route::resource('/siswa', SiswaController::class)->names('siswa');
    Route::get('/export/siswa', [PDFController::class, "generateSiswa"])->name('pdf.siswa');
    Route::get('/export/siswa/excel', [PDFController::class, "exportSiswa"])->name('excel.siswa');
    Route::resource('/obat', ObatController::class)->names('obat');
    Route::get('/export/obat', [PDFController::class, "generateObat"])->name('pdf.obat');
    Route::get('/export/obat/excel', [PDFController::class, "exportObat"])->name('excel.obat');
    Route::resource('/kunjungan', KunjunganController::class)->names('kunjungan');
    Route::get('/export/kunjungan', [PDFController::class, "generateKunjungan"])->name('pdf.kunjungan');
    Route::get('/export/kunjungan/excel', [PDFController::class, "exportKunjungan"])->name('excel.kunjungan');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
