<?php

namespace App\Http\Controllers;

use App\Models\Obat;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ObatController extends Controller
{
    public function index()
    {
        $obats = Obat::latest()->get();
        // return view('obats.index', compact('obats'));
        return Inertia::render('Obat/Dashboard', ['obats' => $obats]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_obat' => 'required|string|max:255',
            'kategori' => 'required|string|max:100',
            'jumlah_stok' => 'required|integer|min:0',
            'satuan' => 'required|string|max:50',
            'tanggal_kadaluarsa' => 'nullable|date',
        ]);

        Obat::create($validated);

        return redirect()->route('obat.index')->with('success', 'Data obat berhasil ditambahkan.');
    }


    public function update(Request $request, Obat $obat)
    {
        $validated = $request->validate([
            'nama_obat' => 'required|string|max:255',
            'kategori' => 'required|string|max:100',
            'jumlah_stok' => 'required|integer|min:0',
            'satuan' => 'required|string|max:50',
            'tanggal_kadaluarsa' => 'nullable|date',
        ]);

        $obat->update($validated);

        return redirect()->route('obat.index')->with('success', 'Data obat berhasil diperbarui.');
    }

    public function destroy(Obat $obat)
    {
        $obat->delete();
        return redirect()->route('obat.index')->with('success', 'Data obat berhasil dihapus.');
    }
}
