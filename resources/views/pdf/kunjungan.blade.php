<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Data Kunjungan</title>
    <style>
        body { font-family: 'DejaVu Sans', 'Noto Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 11px; margin: 15px; }
        h1 { text-align: center; color: #333; margin-bottom: 5px; }
        .subtitle { text-align: center; color: #666; margin-bottom: 20px; font-size: 10px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 6px; text-align: left; }
        th { background-color: #f4f4f4; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .footer { margin-top: 30px; text-align: right; font-size: 9px; color: #999; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .max-w { max-width: 150px; word-wrap: break-word; }
    </style>
</head>
<body>
    <h1>Laporan Data Kunjungan Siswa</h1>
    <p class="subtitle">Dicetak pada: {{ date('d/m/Y H:i') }}</p>
    
    <table>
        <thead>
            <tr>
                <th class="text-center" style="width: 4%;">No</th>
                <th style="width: 15%;">Tanggal Kunjungan</th>
                <th style="width: 15%;">Nama Siswa</th>
                <th style="width: 18%;">Kelas</th>
                <th class="max-w" style="width: 20%;">Keluhan</th>
                <th style="width: 12%;">Obat</th>
                <th class="text-center" style="width: 8%;">Jumlah</th>
            </tr>
        </thead>
        <tbody>
            @foreach($kunjungans as $index => $kunjungan)
            <tr>
                <td class="text-center">{{ $index + 1 }}</td>
                <td>{{ \Carbon\Carbon::parse($kunjungan->tanggal_kunjungan)->format('d/m/Y H:i') }}</td>
                <td>{{ $kunjungan->siswa->nama ?? '-' }}</td>
                <td>{{ $kunjungan->siswa->kelas ?? '-' }}</td>
                <td class="max-w">{{ $kunjungan->keluhan }}</td>
                <td>{{ $kunjungan->obat->nama_obat ?? 'Tidak ada obat' }}</td>
                <td class="text-center">{{ $kunjungan->jumlah_obat ?? 0 }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
    
    <div class="footer">
        <p>Total: {{ $kunjungans->count() }} kunjungan</p>
    </div>
</body>
</html>