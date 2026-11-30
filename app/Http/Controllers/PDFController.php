<?php

namespace App\Http\Controllers;

use App\Models\Siswa;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class PDFController extends Controller
{
    public function generateSiswa()
    {
        $data = [
            'title' => 'Data Siswa',
            'date' => date('m/d/Y'),
            'users' => Siswa::all()
        ];
        $pdf = Pdf::loadView('pdf.export', $data);
        return $pdf->download('datasiswa.pdf');
    }
}
