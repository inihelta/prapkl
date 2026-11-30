<?php

namespace App\Exports;

use App\Models\Obat;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ObatExport implements FromCollection, WithHeadings, WithMapping, WithStyles, WithColumnWidths
{
    public function collection(): Collection
    {
        return Obat::latest()->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Obat',
            'Kategori',
            'Stok',
            'Satuan',
            'Kadaluarsa',
            'Tanggal Masuk',
        ];
    }

    public function map($obat): array
    {
        static $no = 0;
        $no++;

        return [
            $no,
            $obat->nama_obat,
            $obat->kategori,
            $obat->jumlah_stok,
            $obat->satuan,
            $obat->tanggal_kadaluarsa ? $obat->tanggal_kadaluarsa->format('d/m/Y') : '-',
            $obat->created_at->format('d/m/Y'),
        ];
    }

    public function styles(Worksheet $sheet): ?array
    {
        return [
            1 => ['font' => ['bold' => true], 'fill' => ['fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID, 'startColor' => ['rgb' => 'E5E7EB']]],
        ];
    }

    public function columnWidths(): array
    {
        return [
            'A' => 5,
            'B' => 30,
            'C' => 20,
            'D' => 12,
            'E' => 15,
            'F' => 18,
            'G' => 18,
        ];
    }
}