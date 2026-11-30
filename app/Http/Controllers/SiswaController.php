<?php

namespace App\Http\Controllers;

use App\Models\Siswa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SiswaController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search', '');

        $siswas = Siswa::query()
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama', 'like', "%{$search}%")
                      ->orWhere('kelas', 'like', "%{$search}%")
                      ->orWhere('jurusan', 'like', "%{$search}%")
                      ->orWhere('no_hp', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->get();

        return Inertia::render('Siswa/Dashboard', [
            "siswas" => $siswas,
            "search" => $search,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            "nama" => 'required|string',
            "kelas" => 'required|string',
            "jurusan" => 'required|string',
            "jenis_kelamin" => 'required|in:L,P',
            "no_hp" => 'required',
        ]);

        Siswa::create($validated);

        return redirect()->route('siswa.index')->with('success', 'Data siswa berhasil ditambahkan.');
    }

    public function update(Request $request, Siswa $siswa)
    {
        $validated = $request->validate([
            "nama" => 'required|string',
            "kelas" => 'required|string',
            "jurusan" => 'required|string',
            "jenis_kelamin" => 'required|in:L,P',
            "no_hp" => 'required',
        ]);

        $siswa->update($validated);

        return redirect()->route('siswa.index')->with('success', 'Data siswa berhasil diperbarui.');
    }

    public function destroy(Siswa $siswa)
    {
        $siswa->delete();
        return redirect()->route('siswa.index')->with('success', 'Data siswa berhasil dihapus.');
    }
}
