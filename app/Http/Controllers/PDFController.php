<?php

namespace App\Http\Controllers;

use App\Models\Siswa;
use App\Models\Obat;
use App\Models\Kunjungan;
use App\Exports\SiswaExport;
use App\Exports\ObatExport;
use App\Exports\KunjunganExport;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Http\Request;

class PDFController extends Controller
{
    public function generateSiswa()
    {
        $siswas = Siswa::latest()->get();
        $pdf = Pdf::loadView('pdf.siswa', ['siswas' => $siswas]);
        return $pdf->download('data-siswa-' . date('Y-m-d') . '.pdf');
    }

    public function generateObat()
    {
        $obats = Obat::latest()->get();
        $pdf = Pdf::loadView('pdf.obat', ['obats' => $obats]);
        return $pdf->download('data-obat-' . date('Y-m-d') . '.pdf');
    }

    public function generateKunjungan()
    {
        $kunjungans = Kunjungan::with(['siswa', 'obat'])->latest('tanggal_kunjungan')->get();
        $pdf = Pdf::loadView('pdf.kunjungan', ['kunjungans' => $kunjungans]);
        return $pdf->download('data-kunjungan-' . date('Y-m-d') . '.pdf');
    }

    public function exportSiswa()
    {
        return Excel::download(new SiswaExport, 'data-siswa-' . date('Y-m-d') . '.xlsx');
    }

    public function exportObat()
    {
        return Excel::download(new ObatExport, 'data-obat-' . date('Y-m-d') . '.xlsx');
    }

    public function exportKunjungan()
    {
        return Excel::download(new KunjunganExport, 'data-kunjungan-' . date('Y-m-d') . '.xlsx');
    }
}
