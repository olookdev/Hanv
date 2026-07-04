"use client";

import { useState } from "react";
import { X, Upload, ImageIcon, Download } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import SpkPdf from "./pdf/spkPdf";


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
    order: OrderDetail;
    onClose: () => void;
};

export default function BuatSpk({
    open,
    order,
    onClose,
}: Props) {

    if (!open) return null;

    const [desainProduk, setDesainProduk] =
        useState<File | null>(null);

    const [detailBordir, setDetailBordir] =
        useState<File | null>(null);

    const [sizeCard, setSizeCard] =
        useState<File | null>(null);

    const fileToBase64 = (file: File): Promise<string> => {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.readAsDataURL(file);

            reader.onload = () => {

                resolve(reader.result as string);

            };

            reader.onerror = (error) => {

                reject(error);

            };

        });

    };

    const handleGenerate = async () => {

        const desain =
            desainProduk
                ? await fileToBase64(desainProduk)
                : "";

        const bordir =
            detailBordir
                ? await fileToBase64(detailBordir)
                : "";

        const size =
            sizeCard
                ? await fileToBase64(sizeCard)
                : "";

        const blob = await pdf(

            <SpkPdf
                order={order}
                desainProduk={desain}
                detailBordir={bordir}
                sizeCard={size}
            />

        ).toBlob();

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = `SPK-${order.namaPemesan}.pdf`;

        link.click();

        URL.revokeObjectURL(url);

    };

    const renderUploadCard = (
        title: string,
        file: File | null,
        setFile: React.Dispatch<React.SetStateAction<File | null>>
    ) => {

        return (
            <div className="border rounded-xl shadow-sm overflow-hidden bg-white">

                {/* Header */}

                <div className="bg-[#F06A00] text-white px-5 py-3 font-semibold">

                    {title}

                </div>

                {/* Preview */}

                <div className="h-72 bg-gray-100 flex items-center justify-center">

                    {file ? (

                        <img
                            src={URL.createObjectURL(file)}
                            alt={title}
                            className="max-h-full max-w-full object-contain"
                        />

                    ) : (

                        <div className="text-center text-gray-400">

                            <ImageIcon
                                size={60}
                                className="mx-auto mb-3"
                            />

                            <p className="font-medium">

                                Belum ada gambar

                            </p>

                        </div>

                    )}

                </div>

                {/* Upload */}

                <div className="p-5">

                    <label
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F06A00] hover:bg-[#d85d00] text-white cursor-pointer transition"
                    >

                        <Upload size={18} />

                        Upload Gambar

                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            onChange={(e) => {

                                const selected =
                                    e.target.files?.[0];

                                if (selected) {

                                    setFile(selected);

                                }

                            }}
                        />

                    </label>

                    {file && (

                        <div className="mt-4">

                            <p className="text-xs text-gray-500">

                                Nama File

                            </p>

                            <p className="font-medium break-all">

                                {file.name}

                            </p>

                            <p className="text-xs text-gray-400 mt-1">

                                {(file.size / 1024 / 1024).toFixed(2)} MB

                            </p>

                        </div>

                    )}

                </div>

            </div>

        );

    };
    return (

        <div className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex justify-center items-center p-6">

            <div className="w-full max-w-7xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                {/* ================= HEADER ================= */}

                <div className="sticky top-0 z-20 bg-white border-b px-8 py-5 flex justify-between items-center">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">
                            Generate SPK
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Upload gambar yang akan dimasukkan ke dalam SPK Produksi
                        </p>

                    </div>

                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 flex justify-center items-center"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* ================= INFORMASI ================= */}

                <div className="p-8 pb-0">

                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">

                        <div className="grid md:grid-cols-4 gap-5">

                            <div>

                                <p className="text-sm text-gray-500">
                                    Nama Pemesan
                                </p>

                                <p className="font-semibold mt-1">
                                    {order.namaPemesan}
                                </p>

                            </div>

                            <div>

                                <p className="text-sm text-gray-500">
                                    Produk
                                </p>

                                <p className="font-semibold mt-1">
                                    {order.produk}
                                </p>

                            </div>

                            <div>

                                <p className="text-sm text-gray-500">
                                    Kategori
                                </p>

                                <p className="font-semibold mt-1">
                                    {order.kategori}
                                </p>

                            </div>

                            <div>

                                <p className="text-sm text-gray-500">
                                    Jenis Produksi
                                </p>

                                <p className="font-semibold mt-1">
                                    {order.sablonBordir}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ================= CONTENT ================= */}

                <div className="grid lg:grid-cols-3 gap-8 p-8">

                    {renderUploadCard(
                        "Desain Produk",
                        desainProduk,
                        setDesainProduk
                    )}

                    {renderUploadCard(
                        "Detail Bordir",
                        detailBordir,
                        setDetailBordir
                    )}

                    {renderUploadCard(
                        "Size Card",
                        sizeCard,
                        setSizeCard
                    )}

                </div>

                {/* ================= FOOTER ================= */}

                <div className="sticky bottom-0 bg-white border-t px-8 py-5 flex justify-end gap-3">

                    <button
                        onClick={handleGenerate}
                        disabled={
                            !desainProduk ||
                            !detailBordir ||
                            !sizeCard
                        }
                        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold transition"
                    >

                        <Download size={18} />

                        Download SPK

                    </button>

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