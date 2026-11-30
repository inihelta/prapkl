import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import {
    Users,
    Pill,
    ClipboardList,
    AlertTriangle,
    TrendingUp,
    Calendar,
    Download,
} from "lucide-react";

const StatCard = ({ title, value, icon: Icon, color, href, subtitle }) => (
    <a href={href} className="block">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow h-full">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                        {value}
                    </p>
                    {subtitle && (
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            {subtitle}
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
        </div>
    </a>
);

const RecentTable = ({ title, data, columns, emptyMessage, href }) => {
    if (!data.length) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {title}
                    </h3>
                    {href && (
                        <a
                            href={href}
                            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                            Lihat semua
                        </a>
                    )}
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    {emptyMessage}
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {title}
                </h3>
                {href && (
                    <a
                        href={href}
                        className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        Lihat semua
                    </a>
                )}
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={`px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider ${col.className || ""}`}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {data.map((item, index) => (
                            <tr
                                key={item.id || index}
                                className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={`px-4 py-3 text-sm text-gray-900 dark:text-gray-100 ${col.className || ""}`}
                                    >
                                        {col.render
                                            ? col.render(item)
                                            : (item[col.key] ?? "-")}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default function Dashboard({ stats, kunjungan_terbaru, obat_habis }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
                        <StatCard
                            title="Total Siswa"
                            value={stats.total_siswa}
                            icon={Users}
                            color="bg-blue-500"
                            href={route("siswa.index")}
                        />
                        <StatCard
                            title="Total Obat"
                            value={stats.total_obat}
                            icon={Pill}
                            color="bg-green-500"
                            href={route("obat.index")}
                        />
                        <StatCard
                            title="Total Kunjungan"
                            value={stats.total_kunjungan}
                            icon={ClipboardList}
                            color="bg-purple-500"
                            href={route("kunjungan.index")}
                        />
                        <StatCard
                            title="Kunjungan Hari Ini"
                            value={stats.kunjungan_hari_ini}
                            icon={Calendar}
                            color="bg-orange-500"
                            href={route("kunjungan.index")}
                            subtitle={`Bulan ini: ${stats.kunjungan_bulan_ini}`}
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <RecentTable
                            title="Kunjungan Terbaru"
                            data={kunjungan_terbaru}
                            columns={[
                                {
                                    key: "tanggal",
                                    label: "Tanggal",
                                    className: "font-medium",
                                    render: (item) =>
                                        new Date(
                                            item.tanggal_kunjungan,
                                        ).toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "short",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        }),
                                },
                                {
                                    key: "siswa",
                                    label: "Siswa",
                                    render: (item) => item.siswa?.nama || "-",
                                },
                                {
                                    key: "kelas",
                                    label: "Kelas",
                                    render: (item) => item.siswa?.kelas || "-",
                                    className: "hidden sm:table-cell",
                                },
                                {
                                    key: "keluhan",
                                    label: "Keluhan",
                                    className: "max-w-xs",
                                    render: (item) =>
                                        item.keluhan?.substring(0, 50) +
                                        (item.keluhan?.length > 50
                                            ? "..."
                                            : ""),
                                },
                                {
                                    key: "obat",
                                    label: "Obat",
                                    render: (item) =>
                                        item.obat?.nama_obat || "Tidak ada",
                                    className: "hidden md:table-cell",
                                },
                            ]}
                            emptyMessage="Belum ada data kunjungan"
                            href={route("kunjungan.index")}
                        />

                        {/* Obat Stok Rendah */}
                        <RecentTable
                            title="Obat Stok Rendah"
                            data={obat_habis}
                            columns={[
                                {
                                    key: "nama_obat",
                                    label: "Nama Obat",
                                    className: "font-medium",
                                },
                                {
                                    key: "kategori",
                                    label: "Kategori",
                                    className: "hidden sm:table-cell",
                                },
                                {
                                    key: "jumlah_stok",
                                    label: "Stok",
                                    className: "text-center",
                                    render: (item) =>
                                        item.jumlah_stok.toString(),
                                },
                                {
                                    key: "satuan",
                                    label: "Satuan",
                                    className:
                                        "text-center hidden md:table-cell",
                                },
                                {
                                    key: "kadaluarsa",
                                    label: "Kadaluarsa",
                                    className: "hidden lg:table-cell",
                                    render: (item) =>
                                        item.tanggal_kadaluarsa
                                            ? new Date(
                                                  item.tanggal_kadaluarsa,
                                              ).toLocaleDateString("id-ID")
                                            : "-",
                                },
                            ]}
                            emptyMessage="Semua obat stok aman"
                            href={route("obat.index")}
                        />
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Aksi Cepat
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            <a href={route("siswa.create")}>
                                <Button className="gap-2">
                                    <Users className="w-4 h-4" />
                                    Tambah Siswa
                                </Button>
                            </a>
                            <a href={route("obat.create")}>
                                <Button variant="outline" className="gap-2">
                                    <Pill className="w-4 h-4" />
                                    Tambah Obat
                                </Button>
                            </a>
                            <a href={route("kunjungan.create")}>
                                <Button variant="secondary" className="gap-2">
                                    <ClipboardList className="w-4 h-4" />
                                    Catat Kunjungan
                                </Button>
                            </a>
                            <a href={route("pdf.siswa")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <Users className="w-4 h-4" />
                                    Export PDF Siswa
                                </Button>
                            </a>
                            <a href={route("pdf.obat")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <Pill className="w-4 h-4" />
                                    Export PDF Obat
                                </Button>
                            </a>
                            <a href={route("pdf.kunjungan")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <ClipboardList className="w-4 h-4" />
                                    Export PDF Kunjungan
                                </Button>
                            </a>
                            <a href={route("excel.siswa")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <Download className="w-4 h-4" />
                                    Export Excel Siswa
                                </Button>
                            </a>
                            <a href={route("excel.obat")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <Download className="w-4 h-4" />
                                    Export Excel Obat
                                </Button>
                            </a>
                            <a href={route("excel.kunjungan")} target="_blank">
                                <Button variant="ghost" className="gap-2">
                                    <Download className="w-4 h-4" />
                                    Export Excel Kunjungan
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
