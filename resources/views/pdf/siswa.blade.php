<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Data Siswa</title>
    <style>
        body { font-family: 'DejaVu Sans', 'Noto Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 12px; margin: 20px; }
        h1 { text-align: center; color: #333; margin-bottom: 5px; }
        .subtitle { text-align: center; color: #666; margin-bottom: 20px; font-size: 11px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f4f4f4; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .footer { margin-top: 30px; text-align: right; font-size: 10px; color: #999; }
        .text-center { text-align: center; }
    </style>
</head>
<body>
    <h1>Laporan Data Siswa</h1>
    <p class="subtitle">Dicetak pada: {{ date('d/m/Y H:i') }}</p>
    
    <table>
        <thead>
            <tr>
                <th class="text-center" style="width: 5%;">No</th>
                <th style="width: 20%;">Nama</th>
                <th class="text-center" style="width: 10%;">Kelas</th>
                <th style="width: 15%;">Jurusan</th>
                <th class="text-center" style="width: 12%;">Jenis Kelamin</th>
                <th style="width: 15%;">Nomor HP</th>
                <th class="text-center" style="width: 12%;">Tanggal Daftar</th>
            </tr>
        </thead>
        <tbody>
            @foreach($siswas as $index => $siswa)
            <tr>
                <td class="text-center">{{ $index + 1 }}</td>
                <td>{{ $siswa->nama }}</td>
                <td class="text-center">{{ $siswa->kelas }}</td>
                <td>{{ $siswa->jurusan }}</td>
                <td class="text-center">{{ $siswa->jenis_kelamin == 'L' ? 'Laki-laki' : 'Perempuan' }}</td>
                <td>{{ $siswa->no_hp }}</td>
                <td class="text-center">{{ \Carbon\Carbon::parse($siswa->created_at)->format('d/m/Y') }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
    
    <div class="footer">
        <p>Total: {{ $siswas->count() }} siswa</p>
    </div>
</body>
</html>