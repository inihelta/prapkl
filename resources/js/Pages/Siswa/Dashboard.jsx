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

export default function DashboardSiswa({ siswas, search }) {
    const [activeDialog, setActiveDialog] = useState(null);
    const [editingSiswa, setEditingSiswa] = useState(null);
    const [searchInput, setSearchInput] = useState(search || '');

    const createForm = useForm({
        nama: "",
        kelas: "",
        jurusan: "",
        jenis_kelamin: "L",
        no_hp: "",
    });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('siswa.index'), { search: searchInput }, { only: ['siswas', 'search'] });
    };

    const handleSearchChange = (e) => {
        setSearchInput(e.target.value);
    };

    const clearSearch = () => {
        setSearchInput('');
        router.get(route('siswa.index'), { search: '' }, { only: ['siswas', 'search'] });
    };

    const editForm = useForm({
        nama: "",
        kelas: "",
        jurusan: "",
        jenis_kelamin: "L",
        no_hp: "",
    });

    const deleteForm = useForm({
        _method: "delete",
    });

    const handleCreate = (e) => {
        e.preventDefault();
        createForm.post(route("siswa.store"), {
            onSuccess: () => {
                createForm.reset();
                setActiveDialog(null);
            },
        });
    };

    const handleEdit = (e) => {
        e.preventDefault();
        editForm.put(route("siswa.update", editingSiswa.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingSiswa(null);
            },
        });
    };

    const handleDelete = (e) => {
        e.preventDefault();
        deleteForm.delete(route("siswa.destroy", editingSiswa.id), {
            onSuccess: () => {
                setActiveDialog(null);
                setEditingSiswa(null);
            },
        });
    };

    const openEditDialog = (siswa) => {
        setEditingSiswa(siswa);
        editForm.setData({
            nama: siswa.nama,
            kelas: siswa.kelas,
            jurusan: siswa.jurusan,
            jenis_kelamin: siswa.jenis_kelamin,
            no_hp: siswa.no_hp,
        });
        setActiveDialog("edit");
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Manajemen Siswa
                </h2>
            }
        >
            <Head title="Manajemen Siswa" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-medium">
                                    Data Siswa
                                </span>
                                <div className="flex gap-2 items-center">
                                    <form onSubmit={handleSearch} className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        <input
                                            type="text"
                                            value={searchInput}
                                            onChange={handleSearchChange}
                                            placeholder="Cari nama, kelas, jurusan, no HP..."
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
                                        onClick={() =>
                                            window.open(
                                                route("pdf.siswa"),
                                                "_blank",
                                            )
                                        }
                                    >
                                        Export PDF
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() =>
                                            window.open(
                                                route("excel.siswa"),
                                                "_blank",
                                            )
                                        }
                                    >
                                        <Download className="w-4 h-4 mr-1" />
                                        Export Excel
                                    </Button>
                                    <Button
                                        onClick={() =>
                                            setActiveDialog("create")
                                        }
                                    >
                                        Tambah Siswa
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
                                                    Nama
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Kelas
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Jurusan
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Jenis Kelamin
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                                                >
                                                    Nomor HP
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
                                            {siswas.map((siswa) => (
                                                <tr
                                                    key={siswa.id}
                                                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition duration-150"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {siswa.nama}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {siswa.kelas}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {siswa.jurusan}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {siswa.jenis_kelamin ===
                                                        "L"
                                                            ? "Laki-laki"
                                                            : "Perempuan"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                                                        {siswa.no_hp}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() =>
                                                                openEditDialog(
                                                                    siswa,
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
                                                                setEditingSiswa(
                                                                    siswa,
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
                        <DialogTitle>Tambah Siswa</DialogTitle>
                        <DialogDescription>
                            Isi form di bawah ini untuk menambah data siswa
                            baru.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreate} className="mt-6 space-y-6">
                        <div>
                            <InputLabel htmlFor="nama" value="Nama" />
                            <TextInput
                                id="nama"
                                value={createForm.data.nama}
                                onChange={(e) =>
                                    createForm.setData("nama", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="name"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.nama}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="kelas" value="Kelas" />
                            <TextInput
                                id="kelas"
                                value={createForm.data.kelas}
                                onChange={(e) =>
                                    createForm.setData("kelas", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.kelas}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="jurusan" value="Jurusan" />
                            <TextInput
                                id="jurusan"
                                value={createForm.data.jurusan}
                                onChange={(e) =>
                                    createForm.setData(
                                        "jurusan",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.jurusan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="jenis_kelamin"
                                value="Jenis Kelamin"
                            />
                            <select
                                id="jenis_kelamin"
                                value={createForm.data.jenis_kelamin}
                                onChange={(e) =>
                                    createForm.setData(
                                        "jenis_kelamin",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full border-2 rounded-md border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                required
                            >
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                            <InputError
                                className="mt-2"
                                message={createForm.errors.jenis_kelamin}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="no_hp" value="Nomor HP" />
                            <TextInput
                                id="no_hp"
                                type="tel"
                                value={createForm.data.no_hp}
                                onChange={(e) =>
                                    createForm.setData("no_hp", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="tel"
                            />
                            <InputError
                                className="mt-2"
                                message={createForm.errors.no_hp}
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
                    !open && (setActiveDialog(null), setEditingSiswa(null))
                }
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Siswa</DialogTitle>
                        <DialogDescription>
                            Perbarui data siswa di bawah ini.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEdit} className="mt-6 space-y-6">
                        <InertiaHead>
                            <input type="hidden" name="_method" value="PUT" />
                        </InertiaHead>
                        <div>
                            <InputLabel htmlFor="edit_nama" value="Nama" />
                            <TextInput
                                id="edit_nama"
                                value={editForm.data.nama}
                                onChange={(e) =>
                                    editForm.setData("nama", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="name"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.nama}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="edit_kelas" value="Kelas" />
                            <TextInput
                                id="edit_kelas"
                                value={editForm.data.kelas}
                                onChange={(e) =>
                                    editForm.setData("kelas", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.kelas}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_jurusan"
                                value="Jurusan"
                            />
                            <TextInput
                                id="edit_jurusan"
                                value={editForm.data.jurusan}
                                onChange={(e) =>
                                    editForm.setData("jurusan", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="off"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.jurusan}
                            />
                        </div>
                        <div>
                            <InputLabel
                                htmlFor="edit_jenis_kelamin"
                                value="Jenis Kelamin"
                            />
                            <select
                                id="edit_jenis_kelamin"
                                value={editForm.data.jenis_kelamin}
                                onChange={(e) =>
                                    editForm.setData(
                                        "jenis_kelamin",
                                        e.target.value,
                                    )
                                }
                                className="mt-1 block w-full rounded-md border-2 border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                required
                            >
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                            <InputError
                                className="mt-2"
                                message={editForm.errors.jenis_kelamin}
                            />
                        </div>
                        <div>
                            <InputLabel htmlFor="edit_no_hp" value="Nomor HP" />
                            <TextInput
                                id="edit_no_hp"
                                type="tel"
                                value={editForm.data.no_hp}
                                onChange={(e) =>
                                    editForm.setData("no_hp", e.target.value)
                                }
                                className="mt-1 block w-full"
                                required
                                autoComplete="tel"
                            />
                            <InputError
                                className="mt-2"
                                message={editForm.errors.no_hp}
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingSiswa(null);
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
                    !open && (setActiveDialog(null), setEditingSiswa(null))
                }
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus {editingSiswa?.nama}?</DialogTitle>
                        <DialogDescription>
                            Tindakan ini tidak dapat dibatalkan. Ini akan
                            menghapus data siswa "{editingSiswa?.nama}" secara
                            permanen.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleDelete}>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    setActiveDialog(null);
                                    setEditingSiswa(null);
                                }}
                            >
                                Batal
                            </Button>
                            <Button
                                variant="destructive"
                                type="submit"
                                disabled={
                                    deleteForm.processing || !editingSiswa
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
