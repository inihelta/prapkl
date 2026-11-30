<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Kunjungan extends Model
{
    protected $fillable = [
        "siswa_id",
        "obat_id",
        "tanggal_kunjungan",
        "keluhan",
        "jumlah_obat",
    ];

    protected $casts = [
        'tanggal_kunjungan' => 'datetime',
    ];

    public function Obats(): BelongsTo
    {
        return $this->BelongsTo(Obat::class);
    }
    public function Siswas(): BelongsTo
    {
        return $this->BelongsTo(Siswa::class);
    }
}
