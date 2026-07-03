"use client";

import { X, Phone, User, Building2, Package } from "lucide-react";

type OrderDetail = {
    id: string;
    createdAt: string;

    namaPemesan: string;
    namaInstansi: string | null;
    nomorTelepon: string;

    kategori: string;
    produk: string;
    sablonBordir: string;

    kodeWarna: string | null;
    jenisFont: string | null;
    kancing: string | null;
    resleting: string | null;
    furing: string | null;
    kantong: string | null;

    qtyMerch: number | null;

    linkDesain: string | null;
    keterangan: string | null;

    items: {
        id: string;
        ukuran: string;
        lengan: string | null;
        qty: number;
    }[];

    personalData: {
        id: string;
        nama: string | null;
        nomor: string | null;
        jabatan: string | null;
        ukuran: string | null;
        lengan: string | null;
    }[];
};

type Props = {
    open: boolean;
    order: OrderDetail | null;
    onClose: () => void;
};

export default function DetailPesanan({
    open,
    order,
    onClose,
}: Props) {

    if (!open || !order) return null;

    const totalQty = order.qtyMerch
        ? order.qtyMerch
        : order.items.reduce((a, b) => a + b.qty, 0);



    return (
        <div className="fixed inset-0 z-999 bg-black/40 backdrop-blur-sm flex justify-center items-center p-5">

            <div className="w-full max-w-7xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                {/* ================= HEADER ================= */}

                <div className="sticky top-0 bg-white border-b px-8 py-5 flex justify-between items-center rounded-t-2xl z-20">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Detail Pesanan
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Dibuat pada{" "}
                            {new Date(order.createdAt).toLocaleString("id-ID")}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 transition flex justify-center items-center"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* ================= CONTENT ================= */}

                <div className="p-8 space-y-8">

                    {/* ================================================= */}
                    {/* INFORMASI PEMESAN */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex items-center gap-3">

                            <User className="text-[#F06A00]" />

                            <h2 className="font-bold text-lg">
                                Informasi Pemesan
                            </h2>

                        </div>

                        <div className="grid md:grid-cols-2 gap-6 p-6">

                            <div>
                                <label className="text-sm text-gray-500">
                                    Nama Pemesan
                                </label>

                                <p className="font-semibold text-gray-800 mt-1">
                                    {order.namaPemesan}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Instansi
                                </label>

                                <p className="font-semibold text-gray-800 mt-1">
                                    {order.namaInstansi ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Nomor Telepon
                                </label>

                                <div className="flex items-center gap-2 mt-1">

                                    <Phone size={16} />

                                    <p className="font-semibold">
                                        {order.nomorTelepon}
                                    </p>

                                </div>

                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Tanggal Pesanan
                                </label>

                                <p className="font-semibold mt-1">
                                    {new Date(order.createdAt).toLocaleDateString(
                                        "id-ID",
                                        {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        }
                                    )}
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* INFORMASI PRODUK */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex items-center gap-3">

                            <Package className="text-[#F06A00]" />

                            <h2 className="font-bold text-lg">
                                Informasi Produk
                            </h2>

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">

                            <div>

                                <label className="text-sm text-gray-500">
                                    Produk
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.produk}
                                </p>

                            </div>

                            <div>

                                <label className="text-sm text-gray-500">
                                    Kategori
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.kategori}
                                </p>

                            </div>

                            <div>

                                <label className="text-sm text-gray-500">
                                    Sablon / Bordir
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.sablonBordir}
                                </p>

                            </div>

                            <div>

                                <label className="text-sm text-gray-500">
                                    Total Qty
                                </label>

                                <p className="font-bold text-xl text-[#F06A00] mt-1">
                                    {totalQty}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* SPESIFIKASI PRODUK */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex items-center gap-3">

                            <Building2 className="text-[#F06A00]" />

                            <h2 className="font-bold text-lg">
                                Spesifikasi Produk
                            </h2>

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">

                            <div>
                                <label className="text-sm text-gray-500">
                                    Kode Warna
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.kodeWarna ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Jenis Font
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.jenisFont ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Kancing
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.kancing ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Resleting
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.resleting ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Furing
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.furing ?? "-"}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Kantong
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.kantong ?? "-"}
                                </p>
                            </div>

                        </div>

                    </div>

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b">

                            <h2 className="text-lg font-bold">
                                Link Desain
                            </h2>

                        </div>

                        <div className="p-6">

                            {order.linkDesain ? (

                                <a
                                    href={order.linkDesain}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 underline break-all hover:text-blue-800"
                                >
                                    {order.linkDesain}
                                </a>

                            ) : (

                                <p className="text-gray-500">
                                    Tidak ada link desain.
                                </p>

                            )}

                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* KETERANGAN */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b">

                            <h2 className="text-lg font-bold">
                                Keterangan Tambahan
                            </h2>

                        </div>

                        <div className="p-6">

                            <p className="whitespace-pre-line leading-7 text-gray-700">

                                {order.keterangan ??
                                    "Tidak ada keterangan."}

                            </p>

                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* UKURAN PESANAN */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b">
                            <h2 className="text-lg font-bold">
                                Detail Ukuran Pesanan
                            </h2>
                        </div>

                        {order.items.length === 0 ? (
                            <div className="p-6 text-center text-gray-500">
                                Tidak ada data ukuran.
                            </div>
                        ) : (
                            (() => {
                                const defaultUkuran = [
                                    "XS",
                                    "S",
                                    "M",
                                    "L",
                                    "XL",
                                    "2XL",
                                    "3XL",
                                    "4XL",
                                    "5XL",
                                ];

                                const customUkuran = order.items
                                    .map((i) => i.ukuran.toUpperCase())
                                    .filter((u) => !defaultUkuran.includes(u));

                                // Gabungkan ukuran default + custom (tanpa duplikat)
                                const ukuranList = [
                                    ...defaultUkuran,
                                    ...new Set(customUkuran),
                                ];
                                const jenisLengan = [
                                    ...new Set(order.items.map((i) => i.lengan)),
                                ];

                                return (
                                    <div className="grid md:grid-cols-2 gap-6 p-6">

                                        {jenisLengan.map((lengan) => {

                                            const dataLengan = order.items.filter(
                                                (i) => i.lengan === lengan
                                            );

                                            return (
                                                <div
                                                    key={lengan}
                                                    className="border rounded-xl overflow-hidden"
                                                >

                                                    <div className="bg-[#F06A00] text-white font-bold px-4 py-3 uppercase">
                                                        Lengan {lengan}
                                                    </div>

                                                    <table className="w-full">

                                                        <tbody>

                                                            {ukuranList.map((ukuran) => {

                                                                const item = dataLengan.find(
                                                                    (i) => i.ukuran.toUpperCase() === ukuran.toUpperCase()
                                                                );

                                                                return (
                                                                    <tr
                                                                        key={ukuran}
                                                                        className="border-t"
                                                                    >

                                                                        <td className="px-4 py-3 font-medium">
                                                                            {ukuran}
                                                                        </td>

                                                                        <td className="px-4 py-3 text-center font-bold">
                                                                            {item?.qty ?? 0}
                                                                        </td>

                                                                    </tr>
                                                                );
                                                            })}

                                                        </tbody>

                                                    </table>

                                                </div>
                                            );
                                        })}

                                    </div>
                                );
                            })()
                        )}

                    </div>

                    {/* ================================================= */}
                    {/* DATA PERSONAL */}
                    {/* ================================================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b">

                            <h2 className="text-lg font-bold">
                                Data Personal
                            </h2>

                        </div>

                        {order.personalData.length === 0 ? (

                            <div className="p-6 text-center text-gray-500">
                                Tidak ada data personal.
                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="bg-gray-100">

                                        <tr>

                                            <th className="px-4 py-3 text-center">
                                                No
                                            </th>

                                            <th className="px-4 py-3 text-center">
                                                Ukuran
                                            </th>

                                            <th className="px-4 py-3 text-center">
                                                Lengan
                                            </th>

                                            <th className="px-4 py-3 text-center">
                                                Nama
                                            </th>

                                            <th className="px-4 py-3 text-center">
                                                Nomor
                                            </th>

                                            <th className="px-4 py-3 text-center">
                                                Jabatan
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {order.personalData.map((person, index) => (

                                            <tr
                                                key={person.id}
                                                className="border-t"
                                            >

                                                <td className="text-center py-4">
                                                    {index + 1}
                                                </td>
                                                <td className="text-center font-semibold">
                                                    {person.ukuran ?? "-"}
                                                </td>

                                                <td className="text-center">
                                                    {person.lengan ?? "-"}
                                                </td>

                                                <td className="text-center">
                                                    {person.nama ?? "-"}
                                                </td>

                                                <td className="text-center">
                                                    {person.nomor ?? "-"}
                                                </td>

                                                <td className="text-center">
                                                    {person.jabatan ?? "-"}
                                                </td>



                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                    {/* ================================================= */}
                    {/* LINK DESAIN */}
                    {/* ================================================= */}



                </div>

                {/* ================= FOOTER ================= */}

                <div className="sticky bottom-0 bg-white border-t px-8 py-5 flex justify-end rounded-b-2xl">

                    <button
                        onClick={onClose}
                        className="px-6 py-3 rounded-lg bg-[#F06A00] hover:bg-[#d85d00] text-white font-semibold transition"
                    >
                        Tutup
                    </button>

                </div>

            </div>

        </div>

    );
}