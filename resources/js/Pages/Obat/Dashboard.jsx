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

export default function DashboardObat({ obats, search }) {
    const [activeDialog, setActiveDialog] = useState(null);
    const [editingObat, setEditingObat] = useState(null);
    const [searchInput, setSearchInput] = useState(search || '');

    const createForm = useForm({
        nama_obat: "",
        kategori: "",
        jumlah_stok: 0,
        satuan: "Pcs",
        tanggal_kadaluarsa: "",
    });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('obat.index'), { search: searchInput }, { only: ['obats', 'search'] });
    };

    const handleSearchChange = (e) => {
        setSearchInput(e.target.value);
    };

    const clearSearch = () => {
        setSearchInput('');
        router.get(route('obat.index'), { search: '' }, { only: ['obats', 'search'] });
    };

    const editForm = useForm({
        nama_obat: "",
        kategori: "",
        jumlah_stok: 0,
        satuan: "",
        tanggal_kadaluarsa: "",
    });

    const deleteForm = useForm({
        _method: "delete",
    });

    const handleCreate = (e) => {
        e.preventDefault();
        createForm.post(route("obat.store"), {
            onSuccess: () => {
                createForm.reset();
                setActiveDialog(null);
            },
        });
    };

    const handleEdit = (e) => {
        e.preventDefault();
        editForm.put(route("obat.update", editingObat.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingObat(null);
            },
        });
    };

    const handleDelete = (e) => {
        e.preventDefault();
        deleteForm.delete(route("obat.destroy", editingObat.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingObat(null);
            },
        });
    };

    const openEditDialog = (obat) => {
        setEditingObat(obat);
        editForm.setData({
            nama_obat: obat.nama_obat,
            kategori: obat.kategori,
            jumlah_stok: obat.jumlah_stok,
            satuan: obat.satuan,
            tanggal_kadaluarsa: obat.tanggal_kadaluarsa
                ? obat.tanggal_kadaluarsa.split("T")[0]
                : "",
        });
        setActiveDialog("edit");
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Manajemen Obat
                </h2>
            }
        >
            <Head title="Manajemen Obat" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-medium">
                                    Data Obat
                                </span>
                                <div className="flex gap-2 items-center">
                                    <form onSubmit={handleSearch} className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        <input
                                            type="text"
                                            value={searchInput}
                                            onChange={handleSearchChange}
                                            placeholder="Cari nama obat, kategori, satuan..."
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
                                        onClick={() => window.open(route("pdf.obat"), "_blank")}
                                    >
                                        Export PDF
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => window.open(route("excel.obat"), "_blank")}
                                    >
                                        <Download className="w-4 h-4 mr-1" />
                                        Export Excel
                                    </Button>
                                    <Button
                                        onClick={() => setActiveDialog("create")}
                                    >
                                        Tambah Obat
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
                                                    Nama Obat
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Kategori
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Stok
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Satuan
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Kadaluarsa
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
                                            {obats.map((obat) => (
                                                <tr
                                                    key={obat.id}
                                                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition duration-150"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {obat.nama_obat}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {obat.kategori}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {obat.jumlah_stok}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {obat.satuan}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {obat.tanggal_kadaluarsa
                                                            ? new Date(
                                                                  obat.tanggal_kadaluarsa,
                                                              ).toLocaleDateString(
                                                                  "id-ID",
                                                              )
                                                            : "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                openEditDialog(
                                                                    obat,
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
                                                                setEditingObat(
                                                                    obat,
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
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tambah Obat</DialogTitle>
                        <DialogDescription>
                            Isi form di bawah ini untuk menambah data obat baru.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreate} className="mt-6 space-y-6">
                        <div>
                            <InputLabel htmlFor="nama_obat" value="Nama Obat" />
                            <TextInput
                                id="nama_obat"
                                value={createForm.data.nama_obat}
                                onChange={(e) =>
                                    createForm.setData(
                                        "nama_obat",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.nama_obat}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="kategori" value="Kategori" />
                            <TextInput
                                id="kategori"
                                value={createForm.data.kategori}
                                onChange={(e) =>
                                    createForm.setData(
                                        "kategori",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.kategori}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="jumlah_stok"
                                value="Jumlah Stok"
                            />
                            <TextInput
                                id="jumlah_stok"
                                type="number"
                                min="0"
                                value={createForm.data.jumlah_stok}
                                onChange={(e) =>
                                    createForm.setData(
                                        "jumlah_stok",
                                        parseInt(e.target.value) || 0,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.jumlah_stok}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="satuan" value="Satuan" />
                            <TextInput
                                id="satuan"
                                value={createForm.data.satuan}
                                onChange={(e) =>
                                    createForm.setData("satuan", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.satuan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="tanggal_kadaluarsa"
                                value="Tanggal Kadaluarsa"
                            />
                            <TextInput
                                id="tanggal_kadaluarsa"
                                type="date"
                                value={createForm.data.tanggal_kadaluarsa}
                                onChange={(e) =>
                                    createForm.setData(
                                        "tanggal_kadaluarsa",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.tanggal_kadaluarsa}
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
                    !open && (setActiveDialog(null), setEditingObat(null))
                }
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Obat</DialogTitle>
                        <DialogDescription>
                            Perbarui data obat di bawah ini.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEdit} className="mt-6 space-y-6">
                        <InertiaHead>
                            <input type="hidden" name="_method" value="PUT" />
                        </InertiaHead>
                        <div>
                            <InputLabel
                                htmlFor="edit_nama_obat"
                                value="Nama Obat"
                            />
                            <TextInput
                                id="edit_nama_obat"
                                value={editForm.data.nama_obat}
                                onChange={(e) =>
                                    editForm.setData(
                                        "nama_obat",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.nama_obat}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_kategori"
                                value="Kategori"
                            />
                            <TextInput
                                id="edit_kategori"
                                value={editForm.data.kategori}
                                onChange={(e) =>
                                    editForm.setData("kategori", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.kategori}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_jumlah_stok"
                                value="Jumlah Stok"
                            />
                            <TextInput
                                id="edit_jumlah_stok"
                                type="number"
                                min="0"
                                value={editForm.data.jumlah_stok}
                                onChange={(e) =>
                                    editForm.setData(
                                        "jumlah_stok",
                                        parseInt(e.target.value) || 0,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.jumlah_stok}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="edit_satuan" value="Satuan" />
                            <TextInput
                                id="edit_satuan"
                                value={editForm.data.satuan}
                                onChange={(e) =>
                                    editForm.setData("satuan", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.satuan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_tanggal_kadaluarsa"
                                value="Tanggal Kadaluarsa"
                            />
                            <TextInput
                                id="edit_tanggal_kadaluarsa"
                                type="date"
                                value={editForm.data.tanggal_kadaluarsa}
                                onChange={(e) =>
                                    editForm.setData(
                                        "tanggal_kadaluarsa",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.tanggal_kadaluarsa}
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingObat(null);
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
                    !open && (setActiveDialog(null), setEditingObat(null))
                }
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            Hapus {editingObat?.nama_obat}?
                        </DialogTitle>
                        <DialogDescription>
                            Tindakan ini tidak dapat dibatalkan. Ini akan
                            menghapus data obat "{editingObat?.nama_obat}"
                            secara permanen.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleDelete}>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingObat(null);
                                }}
                            >
                                Batal
                            </Button>
                            <Button
                                variant="destructive"
                                type="submit"
                                disabled={deleteForm.processing || !editingObat}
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
