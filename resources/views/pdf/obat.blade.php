<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Data Obat</title>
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
        .text-right { text-align: right; }
    </style>
</head>
<body>
    <h1>Laporan Data Obat</h1>
    <p class="subtitle">Dicetak pada: {{ date('d/m/Y H:i') }}</p>
    
    <table>
        <thead>
            <tr>
                <th class="text-center" style="width: 5%;">No</th>
                <th style="width: 20%;">Nama Obat</th>
                <th style="width: 15%;">Kategori</th>
                <th class="text-center" style="width: 10%;">Stok</th>
                <th class="text-center" style="width: 10%;">Satuan</th>
                <th class="text-center" style="width: 15%;">Kadaluarsa</th>
                <th class="text-center" style="width: 12%;">Tanggal Masuk</th>
            </tr>
        </thead>
        <tbody>
            @foreach($obats as $index => $obat)
            <tr>
                <td class="text-center">{{ $index + 1 }}</td>
                <td>{{ $obat->nama_obat }}</td>
                <td>{{ $obat->kategori }}</td>
                <td class="text-center">{{ number_format($obat->jumlah_stok) }}</td>
                <td class="text-center">{{ $obat->satuan }}</td>
                <td class="text-center">
                    @if($obat->tanggal_kadaluarsa)
                        {{ \Carbon\Carbon::parse($obat->tanggal_kadaluarsa)->format('d/m/Y') }}
                    @else
                        -
                    @endif
                </td>
                <td class="text-center">{{ \Carbon\Carbon::parse($obat->created_at)->format('d/m/Y') }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
    
    <div class="footer">
        <p>Total: {{ $obats->count() }} obat</p>
    </div>
</body>
</html>