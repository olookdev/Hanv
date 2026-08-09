"use client";

import { X, Phone, User, Building2, Package } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import OrderPDF from "@/app/components/Admin/pdf/orderPdf";
import { Download, FileText } from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";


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
    bahan: string | null;
    deadline: string | null;

    fuzzyScore?: number | null;

    fuzzyStatus?: string | null;

    fuzzyReason?: string[];

    formCompleteness?: number | null;

    personalCompleteness?: number | null;

    items: {
        id: string;
        ukuran: string;
        lengan: string | null;
        qty: number;
    }[];

    personalData: {
        id: string;
        ukuran: string | null;
        lengan: string | null;
        fields: Record<string, string>;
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
    const pdfRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    if (!open || !order) return null;
    const personalColumns = [
        ...new Set(
            order.personalData.flatMap((item) =>
                Object.keys(item.fields ?? {})
            )
        ),
    ];

    const totalQty = order.qtyMerch
        ? order.qtyMerch
        : order.items.reduce((a, b) => a + b.qty, 0);

    const handleDownload = async () => {

        const blob = await pdf(
            // cast to any to avoid conflicting OrderDetail type definitions
            <OrderPDF order={order as any} />
        ).toBlob();

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = `Detail-Pesanan-${order.namaPemesan}.pdf`;

        link.click();

        URL.revokeObjectURL(url);

    };

    const handleNavigateToSPK = () => {
        router.push(`/Admin/Hanv/Hanv-Konveksi/pesanan/${order.id}/buatSPK`);
    };



    return (
        <div className="fixed inset-0 z-999 bg-black/40 backdrop-blur-sm flex justify-center items-center p-2">

            <div ref={pdfRef} className="w-full max-w-7xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">


                {/* ================= HEADER ================= */}

                <div className="sticky top-0 bg-white border-b px-2 md:px-5 py-3 md:py-5 flex justify-between items-center rounded-t-2xl z-20">

                    <div>
                        <h1 className="md:text-2xl text-xl font-bold text-gray-800">
                            Detail Pesanan
                        </h1>

                        <p className="text-xs text-gray-500 md:mt-1">
                            Dibuat pada{" "}
                            {new Date(order.createdAt).toLocaleString("id-ID")}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-10 h-10 cursor-pointer rounded-full hover:bg-gray-100 transition flex justify-center items-center"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* ================= CONTENT ================= */}

                <div className="md:p-8 p-2 space-y-8">

                    <div className="rounded-lg border border-orange-300 bg-orange-50 p-5 mb-6">

                        <h2 className="font-bold text-lg text-[#F06A00] mb-4">
                            Hasil Penilaian
                        </h2>

                        <div className="grid grid-cols-2 gap-4">

                            <div>

                                <p className="text-sm text-gray-500">
                                    Nilai Kelayakan
                                </p>

                                <p className="text-3xl font-bold">
                                    {order?.fuzzyScore?.toFixed(2) ?? "-"}
                                </p>

                            </div>

                            <div>

                                <p className="text-sm text-gray-500">
                                    Status
                                </p>

                                <p className="font-bold">

                                    {order?.fuzzyStatus === "LAYAK_DIPROSES" && (
                                        <span className="text-green-600">
                                            Layak Diproses
                                        </span>
                                    )}

                                    {order?.fuzzyStatus === "PERLU_REVISI" && (
                                        <span className="text-yellow-600">
                                            Perlu Revisi
                                        </span>
                                    )}

                                    {order?.fuzzyStatus === "TIDAK_LAYAK" && (
                                        <span className="text-red-600">
                                            Tidak Layak Diproses
                                        </span>
                                    )}

                                </p>

                            </div>

                        </div>

                    </div>
                    <div className="rounded-lg border p-5 mt-5">

                        <h2 className="font-bold mb-4">

                            Detail Penilaian

                        </h2>

                        <div className="space-y-2">

                            <div className="flex justify-between">

                                <span>Kelengkapan Form</span>

                                <span>

                                    {order?.formCompleteness?.toFixed(2)}%

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Kelengkapan Personal</span>

                                <span>

                                    {order?.personalCompleteness?.toFixed(2)}%

                                </span>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-lg border p-5 mt-5">

                        <h2 className="font-bold mb-4">

                            Alasan Penilaian

                        </h2>

                        <ul className="list-disc pl-5 space-y-2">

                            {order?.fuzzyReason?.map((reason, index) => (

                                <li key={index}>

                                    {reason}

                                </li>

                            ))}

                        </ul>

                    </div>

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

                        <div className="grid md:grid-cols-3 gap-6 p-6">
                            <div>
                                <div className="mb-4">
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
                            </div>


                            <div>
                                <div className="mb-4">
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
                            </div>
                            <div>
                                <label className="text-sm text-gray-500">
                                    Deadline
                                </label>

                                <div className="flex items-center gap-2 mt-1">



                                    <p className="font-semibold">
                                        {order.deadline
                                            ? new Date(order.deadline).toLocaleDateString(
                                                "id-ID",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )
                                            : "Tidak ada deadline"}
                                    </p>

                                </div>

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
                                    Bahan
                                </label>

                                <p className="font-semibold mt-1">
                                    {order.bahan}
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
                            <h2 className="text-lg font-bold text-gray-800">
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
                                    "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"
                                ];

                                // Ambil semua ukuran custom yang unik dari item pesanan
                                const customUkuran = [
                                    ...new Set(
                                        order.items
                                            .map((i) => i.ukuran.toUpperCase())
                                            .filter((u) => !defaultUkuran.includes(u))
                                    )
                                ];

                                // Gabungkan: Ukuran default selalu di atas, ukuran custom selalu di bawah
                                const ukuranList = [...defaultUkuran, ...customUkuran];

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
                                                    className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-gray-50/30"
                                                >
                                                    {/* Header Card Lengan */}
                                                    <div className="bg-[#F06A00] text-white font-bold px-4 py-3 uppercase tracking-wide text-sm flex justify-between items-center">
                                                        <span>Lengan {lengan}</span>
                                                        <span className="text-xs bg-black/10 px-2 py-0.5 rounded-full">
                                                            Total: {dataLengan.reduce((acc, item) => acc + (item.qty ?? 0), 0)} Pcs
                                                        </span>
                                                    </div>

                                                    {/* Grid 2 Kolom untuk menghemat ruang vertikal */}
                                                    <div className="grid grid-cols-2 gap-px bg-gray-200 border-t border-gray-200">
                                                        {ukuranList.map((ukuran) => {
                                                            const item = dataLengan.find(
                                                                (i) => i.ukuran.toUpperCase() === ukuran.toUpperCase()
                                                            );

                                                            const isCustom = !defaultUkuran.includes(ukuran);

                                                            return (
                                                                <div
                                                                    key={ukuran}
                                                                    className={`flex justify-between items-center px-4 py-3 bg-white ${isCustom
                                                                        ? "bg-amber-50/60 hover:bg-amber-50"
                                                                        : "hover:bg-gray-50"
                                                                        }`}
                                                                >
                                                                    {/* Label Ukuran */}
                                                                    <div className="flex items-center gap-1.5 min-w-0">
                                                                        {isCustom && (
                                                                            <span className="text-[10px] uppercase font-bold tracking-tight bg-amber-200 text-amber-900 px-1 py-0.5 rounded">
                                                                                Cust
                                                                            </span>
                                                                        )}
                                                                        <span className={`text-sm uppercase ${isCustom ? "font-semibold text-amber-900" : "font-medium text-gray-600"}`}>
                                                                            {ukuran}
                                                                        </span>
                                                                    </div>

                                                                    {/* Nilai Qty */}
                                                                    <span className={`text-sm font-bold tabular-nums ${item?.qty ? "text-gray-900" : "text-gray-300 font-normal"
                                                                        }`}>
                                                                        {item?.qty ?? 0}
                                                                    </span>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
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

                                            {personalColumns.map((col) => (
                                                <th
                                                    key={col}
                                                    className="px-4 py-3 text-center"
                                                >
                                                    {col}
                                                </th>
                                            ))}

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

                                                {personalColumns.map((col) => (
                                                    <td
                                                        key={col}
                                                        className="text-center"
                                                    >
                                                        {person.fields?.[col] || "-"}
                                                    </td>
                                                ))}



                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

                {/* ================= FOOTER ================= */}

                <div className="sticky bottom-0 bg-white border-t rounded-b-2xl px-4 py-4">
                    <div className="grid grid-cols-2 gap-3 md:flex md:justify-end">

                        <button
                            onClick={handleDownload}
                            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 hover:bg-green-700 px-3 py-3 text-sm font-semibold text-white transition cursor-pointer"
                        >
                            <Download size={18} className="hidden md:block" />
                            <span>Download PDF</span>
                        </button>

                        <button
                            onClick={handleNavigateToSPK}
                            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-3 text-sm font-semibold text-white transition cursor-pointer"
                        >
                            <FileText size={18} className="hidden md:block" />
                            <span>Generate SPK</span>
                        </button>

                    </div>
                </div>

            </div>

        </div>

    );
}