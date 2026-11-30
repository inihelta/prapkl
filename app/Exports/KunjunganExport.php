<?php

namespace App\Exports;

use App\Models\Kunjungan;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class KunjunganExport implements FromCollection, WithHeadings, WithMapping, WithStyles, WithColumnWidths
{
    public function collection(): Collection
    {
        return Kunjungan::with(['siswa', 'obat'])->latest('tanggal_kunjungan')->get();
    }

    public function headings(): array
    {
        return [
            'No',
            'Tanggal Kunjungan',
            'Nama Siswa',
            'Kelas',
            'Keluhan',
            'Obat',
            'Jumlah Obat',
        ];
    }

    public function map($kunjungan): array
    {
        static $no = 0;
        $no++;

        return [
            $no,
            $kunjungan->tanggal_kunjungan->format('d/m/Y H:i'),
            $kunjungan->siswa->nama ?? '-',
            $kunjungan->siswa->kelas ?? '-',
            $kunjungan->keluhan,
            $kunjungan->obat->nama_obat ?? 'Tidak ada obat',
            $kunjungan->jumlah_obat ?? 0,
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
            'B' => 22,
            'C' => 25,
            'D' => 15,
            'E' => 40,
            'F' => 25,
            'G' => 15,
        ];
    }
}