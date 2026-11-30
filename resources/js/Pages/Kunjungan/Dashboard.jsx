import { Button } from "@/Components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useState } from "react";
import { useForm, Head as InertiaHead, router } from "@inertiajs/react";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import { Download, Search, X } from "lucide-react";

export default function DashboardKunjungan({ kunjungans, siswas, obats, search }) {
    const [activeDialog, setActiveDialog] = useState(null);
    const [editingKunjungan, setEditingKunjungan] = useState(null);
    const [searchInput, setSearchInput] = useState(search || '');

    const createForm = useForm({
        siswa_id: "",
        obat_id: "",
        keluhan: "",
        jumlah_obat: 0,
        tanggal_kunjungan: new Date().toISOString().slice(0, 16),
    });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('kunjungan.index'), { search: searchInput }, { only: ['kunjungans', 'search'] });
    };

    const handleSearchChange = (e) => {
        setSearchInput(e.target.value);
    };

    const clearSearch = () => {
        setSearchInput('');
        router.get(route('kunjungan.index'), { search: '' }, { only: ['kunjungans', 'search'] });
    };

    const editForm = useForm({
        siswa_id: "",
        obat_id: "",
        keluhan: "",
        jumlah_obat: 0,
        tanggal_kunjungan: "",
    });

    const deleteForm = useForm({
        _method: "delete",
    });

    const handleCreate = (e) => {
        e.preventDefault();
        createForm.post(route("kunjungan.store"), {
            onSuccess: () => {
                createForm.reset();
                setActiveDialog(null);
            },
        });
    };

    const handleEdit = (e) => {
        e.preventDefault();
        editForm.put(route("kunjungan.update", editingKunjungan.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingKunjungan(null);
            },
        });
    };

    const handleDelete = (e) => {
        e.preventDefault();
        deleteForm.delete(route("kunjungan.destroy", editingKunjungan.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingKunjungan(null);
            },
        });
    };

    const openEditDialog = (kunjungan) => {
        setEditingKunjungan(kunjungan);
        editForm.setData({
            siswa_id: kunjungan.siswa_id,
            obat_id: kunjungan.obat_id || "",
            keluhan: kunjungan.keluhan,
            jumlah_obat: kunjungan.jumlah_obat || 1,
            tanggal_kunjungan: kunjungan.tanggal_kunjungan
                ? kunjungan.tanggal_kunjungan.slice(0, 16)
                : "",
        });
        setActiveDialog("edit");
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Manajemen Kunjungan
                </h2>
            }
        >
            <Head title="Manajemen Kunjungan" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-medium">
                                    Data Kunjungan
                                </span>
                                <div className="flex gap-2 items-center">
                                    <form onSubmit={handleSearch} className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        <input
                                            type="text"
                                            value={searchInput}
                                            onChange={handleSearchChange}
                                            placeholder="Cari keluhan, nama siswa, nama obat..."
                                            className="pl-10 pr-10 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-500 w-64"
                                        />
                                        {searchInput && (
                                            <button
                                                type="button"
                                                onClick={clearSearch}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </form>
                                    <Button
                                        variant="outline"
                                        onClick={() => window.open(route("pdf.kunjungan"), "_blank")}
                                    >
                                        Export PDF
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => window.open(route("excel.kunjungan"), "_blank")}
                                    >
                                        <Download className="w-4 h-4 mr-1" />
                                        Export Excel
                                    </Button>
                                    <Button
                                        onClick={() => setActiveDialog("create")}
                                    >
                                        Tambah Kunjungan
                                    </Button>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-gray-800 overflow-hidden sm:rounded-lg border border-gray-200 dark:border-gray-700">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                                            <tr>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Tanggal
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Siswa
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Keluhan
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Obat
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Jumlah
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                            {kunjungans.map((kunjungan) => (
                                                <tr
                                                    key={kunjungan.id}
                                                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition duration-150"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {kunjungan.tanggal_kunjungan
                                                            ? new Date(
                                                                  kunjungan.tanggal_kunjungan,
                                                              ).toLocaleString(
                                                                  "id-ID",
                                                              )
                                                            : "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {kunjungan.siswa
                                                            ?.nama || "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 max-w-xs truncate">
                                                        {kunjungan.keluhan}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {kunjungan.obat
                                                            ?.nama_obat || "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {kunjungan.jumlah_obat ||
                                                            0}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                openEditDialog(
                                                                    kunjungan,
                                                                )
                                                            }
                                                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 h-auto px-2 py-1"
                                                        >
                                                            Edit
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => {
                                                                setActiveDialog(
                                                                    "delete",
                                                                );
                                                                setEditingKunjungan(
                                                                    kunjungan,
                                                                );
                                                            }}
                                                            className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 h-auto px-2 py-1"
                                                        >
                                                            Hapus
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Dialog */}
            <Dialog
                open={activeDialog === "create"}
                onOpenChange={(open) => !open && setActiveDialog(null)}
            >
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Tambah Kunjungan</DialogTitle>
                        <DialogDescription>
                            Isi form di bawah ini untuk mencatat kunjungan baru.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreate} className="mt-6 space-y-6">
                        <div>
                            <InputLabel htmlFor="siswa_id" value="Siswa" />
                            <select
                                id="siswa_id"
                                value={createForm.data.siswa_id}
                                onChange={(e) =>
                                    createForm.setData(
                                        "siswa_id",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                required
                            >
                                <option value="">Pilih Siswa</option>
                                {siswas.map((siswa) => (
                                    <option key={siswa.id} value={siswa.id}>
                                        {siswa.nama}
                                    </option>
                                ))}
                            </select>
                            <InputError
                                className="mt-2"
                                message={createForm.errors.siswa_id}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="obat_id"
                                value="Obat (Opsional)"
                            />
                            <select
                                id="obat_id"
                                value={createForm.data.obat_id}
                                onChange={(e) =>
                                    createForm.setData(
                                        "obat_id",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                            >
                                <option value="">Tidak ada obat</option>
                                {obats.map((obat) => (
                                    <option key={obat.id} value={obat.id}>
                                        {obat.nama_obat} (Stok:{" "}
                                        {obat.jumlah_stok} {obat.satuan})
                                    </option>
                                ))}
                            </select>
                            <InputError
                                className="mt-2"
                                message={createForm.errors.obat_id}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="keluhan" value="Keluhan" />
                            <textarea
                                id="keluhan"
                                value={createForm.data.keluhan}
                                onChange={(e) =>
                                    createForm.setData(
                                        "keluhan",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                rows="3"
                                required
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.keluhan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="jumlah_obat"
                                value="Jumlah Obat"
                            />
                            <TextInput
                                id="jumlah_obat"
                                type="number"
                                min="0"
                                value={createForm.data.jumlah_obat}
                                onChange={(e) =>
                                    createForm.setData(
                                        "jumlah_obat",
                                        parseInt(e.target.value) || 0,
                                    )
                                }
                                className="mt-1 block w-full"
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.jumlah_obat}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="tanggal_kunjungan"
                                value="Waktu Kunjungan"
                            />
                            <TextInput
                                id="tanggal_kunjungan"
                                type="datetime-local"
                                value={createForm.data.tanggal_kunjungan}
                                onChange={(e) =>
                                    createForm.setData(
                                        "tanggal_kunjungan",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.tanggal_kunjungan}
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setActiveDialog(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={createForm.processing}
                            >
                                {createForm.processing
                                    ? "Menyimpan..."
                                    : "Simpan"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog
                open={activeDialog === "edit"}
                onOpenChange={(open) =>
                    !open && (setActiveDialog(null), setEditingKunjungan(null))
                }
            >
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Edit Kunjungan</DialogTitle>
                        <DialogDescription>
                            Perbarui data kunjungan di bawah ini.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEdit} className="mt-6 space-y-6">
                        <InertiaHead>
                            <input type="hidden" name="_method" value="PUT" />
                        </InertiaHead>
                        <div>
                            <InputLabel htmlFor="edit_siswa_id" value="Siswa" />
                            <select
                                id="edit_siswa_id"
                                value={editForm.data.siswa_id}
                                onChange={(e) =>
                                    editForm.setData("siswa_id", e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                required
                            >
                                <option value="">Pilih Siswa</option>
                                {siswas.map((siswa) => (
                                    <option key={siswa.id} value={siswa.id}>
                                        {siswa.nama}
                                    </option>
                                ))}
                            </select>
                            <InputError
                                className="mt-2"
                                message={editForm.errors.siswa_id}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_obat_id"
                                value="Obat (Opsional)"
                            />
                            <select
                                id="edit_obat_id"
                                value={editForm.data.obat_id}
                                onChange={(e) =>
                                    editForm.setData("obat_id", e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                            >
                                <option value="">Tidak ada obat</option>
                                {obats.map((obat) => (
                                    <option key={obat.id} value={obat.id}>
                                        {obat.nama_obat} (Stok:{" "}
                                        {obat.jumlah_stok} {obat.satuan})
                                    </option>
                                ))}
                            </select>
                            <InputError
                                className="mt-2"
                                message={editForm.errors.obat_id}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_keluhan"
                                value="Keluhan"
                            />
                            <textarea
                                id="edit_keluhan"
                                value={editForm.data.keluhan}
                                onChange={(e) =>
                                    editForm.setData("keluhan", e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                rows="3"
                                required
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.keluhan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_jumlah_obat"
                                value="Jumlah Obat"
                            />
                            <TextInput
                                id="edit_jumlah_obat"
                                type="number"
                                min="0"
                                value={editForm.data.jumlah_obat}
                                onChange={(e) =>
                                    editForm.setData(
                                        "jumlah_obat",
                                        parseInt(e.target.value) || 0,
                                    )
                                }
                                className="mt-1 block w-full"
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.jumlah_obat}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_tanggal_kunjungan"
                                value="Waktu Kunjungan"
                            />
                            <TextInput
                                id="edit_tanggal_kunjungan"
                                type="datetime-local"
                                value={editForm.data.tanggal_kunjungan}
                                onChange={(e) =>
                                    editForm.setData(
                                        "tanggal_kunjungan",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.tanggal_kunjungan}
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingKunjungan(null);
                                }}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={editForm.processing}
                            >
                                {editForm.processing
                                    ? "Menyimpan..."
                                    : "Simpan Perubahan"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Dialog */}
            <Dialog
                open={activeDialog === "delete"}
                onOpenChange={(open) =>
                    !open && (setActiveDialog(null), setEditingKunjungan(null))
                }
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus Kunjungan?</DialogTitle>
                        <DialogDescription>
                            Tindakan ini tidak dapat dibatalkan. Ini akan
                            menghapus data kunjungan untuk siswa "
                            {editingKunjungan?.siswa?.nama}" secara permanen.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleDelete}>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingKunjungan(null);
                                }}
                            >
                                Batal
                            </Button>
                            <Button
                                variant="destructive"
                                type="submit"
                                disabled={
                                    deleteForm.processing || !editingKunjungan
                                }
                            >
                                {deleteForm.processing
                                    ? "Menghapus..."
                                    : "Ya, Hapus"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
