<?php

namespace App\Exports;

use App\Models\Obat;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;

class ObatExport implements FromCollection
{
    public function collection(): Collection
    {
        return Obat::all();
    }
}
