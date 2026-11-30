<?php

namespace App\Http\Controllers;

use App\Models\Kunjungan;
use App\Models\Siswa;
use App\Models\Obat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class KunjunganController extends Controller
{
    public function index()
    {
        $kunjungans = Kunjungan::with(['siswa', 'obat'])->latest('waktu_kunjungan')->get();
        return view('kunjungans.index', compact('kunjungans'));
    }

    public function create()
    {
        $siswas = Siswa::orderBy('nama')->get();
        $obats = Obat::where('stok', '>', 0)->orderBy('nama_obat')->get();
        return view('kunjungans.create', compact('siswas', 'obats'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'siswa_id' => 'required|exists:siswas,id',
            'obat_id' => 'nullable|exists:obats,id',
            'keluhan' => 'required|string',
            'jumlah_obat' => 'nullable|integer|min:1',
            'waktu_kunjungan' => 'required|date',
        ]);

        $validated['jumlah_obat'] = $request->filled('obat_id') ? ($validated['jumlah_obat'] ?? 1) : 0;

        DB::transaction(function () use ($validated) {
            Kunjungan::create($validated);

            if (!empty($validated['obat_id']) && $validated['jumlah_obat'] > 0) {
                Obat::where('id', $validated['obat_id'])->decrement('stok', $validated['jumlah_obat']);
            }
        });

        return redirect()->route('kunjungans.index')->with('success', 'Data kunjungan berhasil dicatat.');
    }

    public function show(Kunjungan $kunjungan)
    {
        $kunjungan->load(['siswa', 'obat']);
        return view('kunjungans.show', compact('kunjungan'));
    }

    public function edit(Kunjungan $kunjungan)
    {
        $siswas = Siswa::orderBy('nama')->get();
        $obats = Obat::orderBy('nama_obat')->get();
        return view('kunjungans.edit', compact('kunjungan', 'siswas', 'obats'));
    }

    public function update(Request $request, Kunjungan $kunjungan)
    {
        $validated = $request->validate([
            'siswa_id' => 'required|exists:siswas,id',
            'obat_id' => 'nullable|exists:obats,id',
            'keluhan' => 'required|string',
            'jumlah_obat' => 'nullable|integer|min:1',
            'waktu_kunjungan' => 'required|date',
        ]);

        $validated['jumlah_obat'] = $request->filled('obat_id') ? ($validated['jumlah_obat'] ?? 1) : 0;

        DB::transaction(function () use ($validated, $kunjungan) {
            // Kembalikan stok obat lama jika sebelumnya memakai obat
            if ($kunjungan->obat_id && $kunjungan->jumlah_obat > 0) {
                Obat::where('id', $kunjungan->obat_id)->increment('stok', $kunjungan->jumlah_obat);
            }

            $kunjungan->update($validated);

            // Kurangi stok obat baru jika dipilih
            if (!empty($validated['obat_id']) && $validated['jumlah_obat'] > 0) {
                Obat::where('id', $validated['obat_id'])->decrement('stok', $validated['jumlah_obat']);
            }
        });

        return redirect()->route('kunjungans.index')->with('success', 'Data kunjungan berhasil diperbarui.');
    }

    public function destroy(Kunjungan $kunjungan)
    {
        DB::transaction(function () use ($kunjungan) {
            if ($kunjungan->obat_id && $kunjungan->jumlah_obat > 0) {
                Obat::where('id', $kunjungan->obat_id)->increment('stok', $kunjungan->jumlah_obat);
            }

            $kunjungan->delete();
        });

        return redirect()->route('kunjungans.index')->with('success', 'Data kunjungan berhasil dihapus.');
    }
}
