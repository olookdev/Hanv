"use client";

import { useState } from "react";
import NavbarAdmin from "@/app/components/Admin/navbarAdmin";
import SidebarAdmin from "@/app/components/Admin/sidebarAdmin";
import {
    Upload,
    Plus,
    Trash2,
    X,
} from "lucide-react";

export default function TambahProduk() {
    const [nama, setNama] = useState("");
    const [keterangan, setKeterangan] = useState("");
    const [harga, setHarga] = useState("");

    const [cover, setCover] = useState<File | null>(null);
    const [coverPreview, setCoverPreview] = useState("");

    const [fotoProduk, setFotoProduk] = useState<File[]>([]);

    const [varian, setVarian] = useState([""]);

    const [ukuran, setUkuran] = useState<string[]>([]);

    const ukuranList = [
        "SS",
        "S",
        "SM",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL",
    ];

    const handleCover = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setCover(file);
        setCoverPreview(URL.createObjectURL(file));
    };

    const handleFotoProduk = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        if (!e.target.files) return;

        const files = Array.from(e.target.files);

        setFotoProduk((prev) => [...prev, ...files]);
    };

    const tambahVarian = () => {
        setVarian([...varian, ""]);
    };

    const updateVarian = (
        index: number,
        value: string
    ) => {
        const data = [...varian];
        data[index] = value;
        setVarian(data);
    };

    const hapusVarian = (index: number) => {
        setVarian(varian.filter((_, i) => i !== index));
    };

    const toggleUkuran = (size: string) => {
        setUkuran((prev) =>
            prev.includes(size)
                ? prev.filter((s) => s !== size)
                : [...prev, size]
        );
    };

    const resetForm = () => {
        setNama("");
        setKeterangan("");
        setHarga("");
        setCover(null);
        setCoverPreview("");
        setFotoProduk([]);
        setVarian([""]);
        setUkuran([]);
    };

    const handleSubmit = async () => {
        if (!nama.trim()) {
            alert("Nama produk wajib diisi");
            return;
        }

        if (!cover) {
            alert("Foto cover wajib diupload");
            return;
        }

        const data = {
            nama,
            keterangan,
            harga,
            ukuran,
            varian,
            cover,
            fotoProduk,
        };

        console.log(data);

        alert("Produk berhasil ditambahkan");

        // nanti kirim ke API
        // fetch(...)
    };

    return (
        <main className="bg-[#fafafa] min-h-screen">
            <NavbarAdmin />

            <SidebarAdmin />

            <section className="flex-1 lg:pl-55 pt-10 min-h-screen transition-all duration-300">
                <div className="px-2 py-4 sm:p-6 md:p-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
                        Tambah Produk
                    </h1>

                    <div className="bg-white rounded-2xl border shadow p-6 grid lg:grid-cols-2 gap-8">

                        {/* KIRI */}
                        <div>

                            {/* Nama */}
                            <div className="mb-5">
                                <label className="font-semibold block mb-2">
                                    Nama :
                                </label>

                                <input
                                    type="text"
                                    value={nama}
                                    onChange={(e) =>
                                        setNama(e.target.value)
                                    }
                                    className="w-full border rounded-lg px-4 py-3 outline-none"
                                    placeholder="Nama produk"
                                />
                            </div>

                            {/* Keterangan */}
                            <div className="mb-5">
                                <label className="font-semibold block mb-2">
                                    Keterangan :
                                </label>

                                <textarea
                                    value={keterangan}
                                    onChange={(e) =>
                                        setKeterangan(e.target.value)
                                    }
                                    rows={7}
                                    className="w-full border rounded-lg p-4 resize-none outline-none"
                                    placeholder="Deskripsi produk..."
                                />
                            </div>

                            {/* Varian */}
                            <div className="mb-6">
                                <label className="font-semibold block mb-2">
                                    Varian :
                                </label>

                                <div className="space-y-3">
                                    {varian.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3"
                                        >
                                            <input
                                                type="text"
                                                value={item}
                                                onChange={(e) =>
                                                    updateVarian(
                                                        index,
                                                        e.target.value
                                                    )
                                                }
                                                className="border rounded-lg px-3 py-2"
                                                placeholder="Hitam"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    hapusVarian(index)
                                                }
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full text-sm"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={tambahVarian}
                                    className="mt-3 flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg"
                                >
                                    <Plus size={18} />
                                    Tambah
                                </button>
                            </div>

                            {/* Ukuran */}
                            <div className="mb-6">
                                <label className="font-semibold block mb-3">
                                    Ukuran :
                                </label>

                                <div className="flex flex-wrap gap-2">
                                    {ukuranList.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() =>
                                                toggleUkuran(size)
                                            }
                                            className={`px-5 py-2 rounded-lg border transition
                                                ${ukuran.includes(size)
                                                    ? "bg-black text-white"
                                                    : "bg-white"
                                                }
                                            `}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Harga */}
                            <div>
                                <label className="font-semibold block mb-2">
                                    Harga :
                                </label>

                                <input
                                    type="number"
                                    value={harga}
                                    onChange={(e) =>
                                        setHarga(e.target.value)
                                    }
                                    className="w-full border rounded-lg px-4 py-3"
                                    placeholder="50000"
                                />
                            </div>
                        </div>

                        {/* KANAN */}
                        <div>

                            {/* Cover */}
                            <div className="mb-6">
                                <label className="font-semibold block mb-2">
                                    Foto Cover :
                                </label>

                                <label className="border rounded-xl cursor-pointer overflow-hidden bg-gray-100 block">
                                    {coverPreview ? (
                                        <img
                                            src={coverPreview}
                                            alt="Cover"
                                            className="w-full h-auto"
                                        />
                                    ) : (
                                        <div className="h-64 flex flex-col items-center justify-center">
                                            <Upload
                                                size={50}
                                                className="mx-auto"
                                            />
                                            <p>Upload Here</p>
                                        </div>
                                    )}

                                    <input
                                        hidden
                                        type="file"
                                        accept="image/*"
                                        onChange={handleCover}
                                    />
                                </label>
                            </div>

                            {/* Foto Produk */}
                            <div>
                                <label className="font-semibold block mb-2">
                                    Foto Produk :
                                </label>

                                <label className="border rounded-xl h-24 flex items-center justify-center cursor-pointer bg-gray-100">
                                    <div className="text-center">
                                        <Upload
                                            size={35}
                                            className="mx-auto"
                                        />
                                        <p>
                                            Upload Here
                                        </p>
                                    </div>

                                    <input
                                        hidden
                                        multiple
                                        type="file"
                                        accept="image/*"
                                        onChange={
                                            handleFotoProduk
                                        }
                                    />
                                </label>

                                <div className="grid grid-cols-4 gap-3 mt-4">
                                    {fotoProduk.map(
                                        (file, index) => (
                                            <div
                                                key={index}
                                                className="relative"
                                            >
                                                <img
                                                    src={URL.createObjectURL(
                                                        file
                                                    )}
                                                    alt=""
                                                    className="aspect-square rounded-lg object-cover border"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setFotoProduk(
                                                            fotoProduk.filter(
                                                                (
                                                                    _,
                                                                    i
                                                                ) =>
                                                                    i !==
                                                                    index
                                                            )
                                                        )
                                                    }
                                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
                                                >
                                                    <X
                                                        size={
                                                            14
                                                        }
                                                    />
                                                </button>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            {/* Tombol */}
                            <div className="flex justify-end gap-3 mt-10">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="px-8 py-3 cursor-pointer rounded-lg border font-semibold"
                                >
                                    BATAL
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="px-8 py-3 cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                                >
                                    TAMBAH
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}