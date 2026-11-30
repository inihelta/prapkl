<?php

namespace App\Exports;

use App\Models\Kunjungan;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;

class KunjunganExport implements FromCollection
{
    public function collection(): Collection
    {
        return Kunjungan::all();
    }
}
