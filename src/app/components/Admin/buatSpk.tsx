"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import imageCompression from "browser-image-compression";
import {
    X,
    Upload,
    Download,
    Loader2,
    Image as ImageIcon,
    Shirt,
    Ruler,
} from "lucide-react";
import SpkPdf from "./pdf/spkPdf";

type Props = {
    order: any;
    open: boolean;
    onClose: () => void;
};

export default function BuatSpk({
    order,
    open,
    onClose,
}: Props) {

    const [desainProduk, setDesainProduk] = useState<string[]>([]);
    const [detailBordir, setDetailBordir] = useState<string[]>([]);
    const [sizeCard, setSizeCard] = useState("");

    const [compressing, setCompressing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [generating, setGenerating] = useState(false);

    const resetForm = () => {
        setDesainProduk([]);
        setDetailBordir([]);
        setSizeCard("");

        setProgress(0);
        setCompressing(false);

    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;

            reader.readAsDataURL(file);
        });
    };
    const handleDownload = async () => {

        setGenerating(true);

        try {

            const blob = await pdf(

                <SpkPdf
                    order={order}
                    desainProduk={desainProduk}
                    detailBordir={detailBordir}
                    sizeCard={sizeCard}
                />

            ).toBlob();

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = `SPK-${order.kodePesanan}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            URL.revokeObjectURL(url);


            resetForm();
            onClose();

        } catch (err) {

            console.error(err);

        } finally {

            setGenerating(false);

        }

    };
    const handleClose = () => {
        resetForm();
        onClose();
    };



    const compressImages = async (files: FileList | File[]) => {

        setCompressing(true);

        try {

            const compressed = await Promise.all(

                Array.from(files).map(async (file) => {

                    return await imageCompression(file, {
                        maxSizeMB: 0.5,
                        maxWidthOrHeight: 1600,
                        useWebWorker: true,
                        initialQuality: 0.8,
                        onProgress: (p) => setProgress(p),
                    });

                })

            );

            return compressed;

        } finally {

            setCompressing(false);
            setProgress(100);

        }

    };

    const canDownload =
        !compressing &&
        sizeCard.length > 0 &&
        desainProduk.length > 0 &&
        detailBordir.length > 0;

    if (!open) return null;

    return (

        <div className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm flex justify-center items-center p-5">

            <div className="w-full max-w-6xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                {/* ================= HEADER ================= */}

                <div className="sticky top-0 z-20 bg-white border-b rounded-t-2xl px-8 py-5 flex justify-between items-center">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">
                            Generate SPK
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Upload gambar yang dibutuhkan sebelum membuat SPK.
                        </p>

                    </div>

                    <button
                        onClick={handleClose}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
                    >
                        <X />
                    </button>

                </div>

                {/* ================= CONTENT ================= */}

                <div className="p-8 space-y-8">

                    {/* ================= DISPLAY ================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex justify-between items-center">

                            <div className="flex items-center gap-3">

                                <Shirt className="text-[#F06A00]" />

                                <div>

                                    <h2 className="font-bold text-lg">
                                        Display Produk
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Upload mockup produk yang akan ditampilkan.
                                    </p>

                                </div>

                            </div>

                            <span className="bg-orange-100 text-[#F06A00] px-3 py-1 rounded-full text-sm font-semibold">

                                {desainProduk.length} gambar

                            </span>

                        </div>

                        <div className="p-6">

                            <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#F06A00] transition">

                                <Upload
                                    className="text-[#F06A00]"
                                    size={42}
                                />

                                <h3 className="font-semibold mt-4">
                                    Upload Display Produk
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    JPG, PNG, WEBP
                                </p>

                                <input
                                    hidden
                                    multiple
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {

                                        if (!e.target.files) return;

                                        const files = await compressImages(e.target.files);

                                        const base64 = await Promise.all(
                                            files.map(file => fileToBase64(file))
                                        );

                                        setDesainProduk(base64);

                                    }}
                                />

                            </label>

                            {desainProduk.length > 0 && (

                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">

                                    {desainProduk.map((img, index) => (

                                        <div
                                            key={index}
                                            className="relative"
                                        >

                                            <img
                                                src={img}
                                                className="aspect-square rounded-xl border object-cover"
                                            />

                                            <span className="absolute top-2 right-2 bg-black/70 text-white text-xs rounded-full w-6 h-6 flex justify-center items-center">

                                                {index + 1}

                                            </span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                    {/* ================= BORDIR ================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex justify-between items-center">

                            <div className="flex gap-3 items-center">

                                <ImageIcon className="text-[#F06A00]" />

                                <div>

                                    <h2 className="font-bold text-lg">
                                        Detail Bordir
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Upload detail bordir atau sablon.
                                    </p>

                                </div>

                            </div>

                            <span className="bg-orange-100 text-[#F06A00] px-3 py-1 rounded-full text-sm font-semibold">

                                {detailBordir.length} gambar

                            </span>

                        </div>

                        <div className="p-6">

                            <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#F06A00] transition">

                                <Upload
                                    className="text-[#F06A00]"
                                    size={42}
                                />

                                <h3 className="font-semibold mt-4">

                                    Upload Detail Bordir

                                </h3>

                                <p className="text-sm text-gray-500 mt-1">

                                    JPG, PNG, WEBP

                                </p>

                                <input
                                    hidden
                                    multiple
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {

                                        if (!e.target.files) return;

                                        const files = await compressImages(e.target.files);

                                        const base64 = await Promise.all(
                                            files.map(file => fileToBase64(file))
                                        );

                                        setDetailBordir(base64);

                                    }}
                                />

                            </label>

                            {detailBordir.length > 0 && (

                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">

                                    {detailBordir.map((img, index) => (

                                        <div
                                            key={index}
                                            className="relative"
                                        >

                                            <img
                                                src={img}
                                                className="aspect-square rounded-xl border object-cover"
                                            />

                                            <span className="absolute top-2 right-2 bg-black/70 text-white text-xs rounded-full w-6 h-6 flex justify-center items-center">

                                                {index + 1}

                                            </span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>
                    {/* ================= SIZE CARD ================= */}

                    <div className="bg-white border rounded-xl shadow-sm">

                        <div className="px-6 py-4 border-b flex justify-between items-center">

                            <div className="flex gap-3 items-center">

                                <Ruler className="text-[#F06A00]" />

                                <div>

                                    <h2 className="font-bold text-lg">
                                        Size Card
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Upload gambar size card yang akan dimasukkan ke SPK.
                                    </p>

                                </div>

                            </div>

                            <span className="bg-orange-100 text-[#F06A00] px-3 py-1 rounded-full text-sm font-semibold">

                                {sizeCard ? "1 gambar" : "Belum ada"}

                            </span>

                        </div>

                        <div className="p-6">

                            <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#F06A00] transition">

                                <Upload
                                    className="text-[#F06A00]"
                                    size={42}
                                />

                                <h3 className="font-semibold mt-4">
                                    Upload Size Card
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    JPG, PNG, WEBP
                                </p>

                                <input
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {

                                        if (!e.target.files?.length) return;

                                        setCompressing(true);

                                        try {

                                            const compressed =
                                                await imageCompression(
                                                    e.target.files[0],
                                                    {
                                                        maxSizeMB: 0.5,
                                                        maxWidthOrHeight: 1600,
                                                        useWebWorker: true,
                                                        initialQuality: 0.8,
                                                        onProgress: (p) =>
                                                            setProgress(p),
                                                    }
                                                );

                                            const base64 = await fileToBase64(compressed);

                                            setSizeCard(base64);

                                        } finally {

                                            setCompressing(false);
                                            setProgress(100);

                                        }

                                    }}
                                />

                            </label>

                            {sizeCard.length > 0 && (

                                <div className="mt-6 flex justify-center">

                                    <img
                                        src={sizeCard}
                                        alt="Size Card"
                                        className="rounded-xl border max-h-[420px] object-contain"
                                    />
                                </div>
                            )}


                        </div>

                    </div>

                    {/* ================= LOADING ================= */}

                    {compressing && (

                        <div className="border rounded-xl bg-orange-50 p-6">

                            <div className="flex items-center gap-4">

                                <Loader2
                                    className="animate-spin text-[#F06A00]"
                                    size={28}
                                />

                                <div className="flex-1">

                                    <h3 className="font-semibold">

                                        Mengompres gambar...

                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">

                                        Mohon tunggu hingga seluruh gambar selesai diproses.

                                    </p>

                                    <div className="mt-4 w-full h-3 rounded-full bg-gray-200 overflow-hidden">

                                        <div
                                            className="h-full bg-[#F06A00] transition-all duration-300"
                                            style={{
                                                width: `${progress}%`,
                                            }}
                                        />

                                    </div>

                                    <p className="text-xs text-gray-500 mt-2">

                                        {progress}%

                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

                {/* ================= FOOTER ================= */}

                <div className="sticky bottom-0 bg-white border-t px-8 py-5 rounded-b-2xl flex justify-end gap-3">

                    <button
                        onClick={handleClose}
                        className="px-6 py-3 rounded-lg border hover:bg-gray-100 transition font-semibold"
                    >
                        Batal
                    </button>

                    {!canDownload ? (

                        <button
                            disabled
                            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-400 text-white cursor-not-allowed"
                        >

                            {compressing && (
                                <Loader2
                                    className="animate-spin"
                                    size={18}
                                />
                            )}

                            {compressing
                                ? "Mengompres..."
                                : "Lengkapi Semua Gambar"}

                        </button>

                    ) : (

                        <button
                            onClick={handleDownload}
                            disabled={generating}
                            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold transition"
                        >

                            {generating ? (

                                <Loader2
                                    className="animate-spin"
                                    size={18}
                                />

                            ) : (

                                <Download size={18} />

                            )}

                            {generating
                                ? "Membuat PDF..."
                                : "Download SPK"}

                        </button>

                    )}

                </div>

            </div>

        </div>

    );

}