<?php

namespace App\Http\Controllers;

use App\Models\Kunjungan;
use App\Models\Siswa;
use App\Models\Obat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class KunjunganController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search', '');

        $kunjungans = Kunjungan::with(['siswa', 'obat'])
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('keluhan', 'like', "%{$search}%")
                      ->orWhereHas('siswa', function ($sq) use ($search) {
                          $sq->where('nama', 'like', "%{$search}%");
                      })
                      ->orWhereHas('obat', function ($oq) use ($search) {
                          $oq->where('nama_obat', 'like', "%{$search}%");
                      });
                });
            })
            ->latest('tanggal_kunjungan')
            ->get();

        $siswas = Siswa::orderBy('nama')->get();
        $obats = Obat::orderBy('nama_obat')->get();

        return Inertia::render('Kunjungan/Dashboard', [
            'kunjungans' => $kunjungans,
            'siswas' => $siswas,
            'obats' => $obats,
            'search' => $search,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'siswa_id' => 'required|exists:siswas,id',
            'obat_id' => 'nullable|exists:obats,id',
            'keluhan' => 'required|string',
            'jumlah_obat' => 'nullable|integer|min:0',
            'tanggal_kunjungan' => 'required|date',
        ]);

        $validated['jumlah_obat'] = $request->filled('obat_id') ? ($validated['jumlah_obat'] ?? 1) : 0;

        DB::transaction(function () use ($validated) {
            Kunjungan::create($validated);

            if (!empty($validated['obat_id']) && $validated['jumlah_obat'] > 0) {
                Obat::where('id', $validated['obat_id'])->decrement('jumlah_stok', $validated['jumlah_obat']);
            }
        });

        return redirect()->route('kunjungan.index')->with('success', 'Data kunjungan berhasil dicatat.');
    }

    public function update(Request $request, Kunjungan $kunjungan)
    {
        $validated = $request->validate([
            'siswa_id' => 'required|exists:siswas,id',
            'obat_id' => 'nullable|exists:obats,id',
            'keluhan' => 'required|string',
            'jumlah_obat' => 'nullable|integer|min:0',
            'tanggal_kunjungan' => 'required|date',
        ]);

        $validated['jumlah_obat'] = $request->filled('obat_id') ? ($validated['jumlah_obat'] ?? 1) : 0;

        DB::transaction(function () use ($validated, $kunjungan) {
            $oldObatId = $kunjungan->obat_id;
            $oldJumlah = $kunjungan->jumlah_obat;
            $newObatId = $validated['obat_id'] ?? null;
            $newJumlah = $validated['jumlah_obat'] ?? 0;

            if ($oldObatId && $oldJumlah > 0) {
                if ($oldObatId === $newObatId) {
                    $delta = $newJumlah - $oldJumlah;
                    if ($delta !== 0) {
                        Obat::where('id', $oldObatId)->decrement('jumlah_stok', $delta);
                    }
                } else {
                    Obat::where('id', $oldObatId)->increment('jumlah_stok', $oldJumlah);
                    if ($newObatId && $newJumlah > 0) {
                        Obat::where('id', $newObatId)->decrement('jumlah_stok', $newJumlah);
                    }
                }
            } elseif ($newObatId && $newJumlah > 0) {
                Obat::where('id', $newObatId)->decrement('jumlah_stok', $newJumlah);
            }

            $kunjungan->update($validated);
        });

        return redirect()->route('kunjungan.index')->with('success', 'Data kunjungan berhasil diperbarui.');
    }

    public function destroy(Kunjungan $kunjungan)
    {
        DB::transaction(function () use ($kunjungan) {
            if ($kunjungan->obat_id && $kunjungan->jumlah_obat > 0) {
                Obat::where('id', $kunjungan->obat_id)->increment('jumlah_stok', $kunjungan->jumlah_obat);
            }

            $kunjungan->delete();
        });

        return redirect()->route('kunjungan.index')->with('success', 'Data kunjungan berhasil dihapus.');
    }
}
