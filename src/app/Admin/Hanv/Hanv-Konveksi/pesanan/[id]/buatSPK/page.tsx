'use client';

import React, { useState, ChangeEvent, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Trash2, FileDown, Eye, ArrowRight } from 'lucide-react';
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import SPKDocument from '@/app/components/Admin/pdf/SPKDocument';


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

export default function BuatSPK() {
    const params = useParams();
    const router = useRouter();

    // Mengambil orderId dari dynamic route /pesanan/[id]/buatSPK
    const orderId = params?.id as string;

    // State dengan type safety
    const [displayImages, setDisplayImages] = useState<string[]>([]);
    const [borderImages, setBorderImages] = useState<string[]>([]);
    const [sizeCardImage, setSizeCardImage] = useState<string | null>(null);
    const [showPreview, setShowPreview] = useState<boolean>(false);
    const [order, setOrder] = useState<OrderDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [bahan, setBahan] = useState("");
    const [kode, setKode] = useState("");
    const [keteranganSPK, setKeteranganSPK] = useState("");
    const [linkGdrive, setLinkGdrive] = useState("");
    const [alamat, setAlamat] = useState("");

    const [pdfLoading, setPdfLoading] = useState(false);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await fetch(`/api/order/${orderId}`);
                const result = await res.json();

                if (result.success) {
                    setOrder(result.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (orderId) {
            fetchOrder();
        }
    }, [orderId]);

    // Handler Upload Gambar (Multiple)
    const handleMultipleUpload = (
        e: ChangeEvent<HTMLInputElement>,
        setImages: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const urls = files.map(file => URL.createObjectURL(file));
            setImages(prev => [...prev, ...urls]);
        }
    };

    // Handler Upload Gambar (Single)
    const handleSingleUpload = (
        e: ChangeEvent<HTMLInputElement>,
        setImage: React.Dispatch<React.SetStateAction<string | null>>
    ) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(URL.createObjectURL(file));
        }
    };

    // Hapus Gambar
    const removeImage = (
        index: number,
        images: string[],
        setImages: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
        const updated = images.filter((_, i) => i !== index);
        setImages(updated);
    };

    return (
        <main className="bg-[#fafafa] min-h-screen">
            {/* Main Section Container - Diselaraskan dengan layout Sidebar & Navbar */}
            <section className="flex-1 lg:pl-65 pt-15 min-h-screen transition-all duration-300">
                <div className="px-4 py-6 sm:p-6 md:p-8 max-w-6xl mx-auto">

                    {/* Header Halaman */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => router.back()}
                                className="p-2 bg-white hover:bg-gray-100 rounded-lg border border-gray-300 text-gray-700 transition shadow-sm cursor-pointer"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                                    Buat SPK <span className="text-[#F06A00]"># {orderId}</span>
                                </h1>
                                <p className="text-sm text-gray-500 mt-1">Upload gambar dokumen pendukung untuk digenerate ke Surat Perintah Kerja PDF.</p>
                            </div>
                        </div>

                        {/* Toggle Atas untuk kembali dari Preview */}
                        {showPreview && (
                            <button
                                onClick={() => setShowPreview(false)}
                                className="flex items-center justify-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-500 text-sm font-medium text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-gray-50 transition shadow-sm cursor-pointer"
                            >
                                <ArrowLeft size={16} />
                                <span>Kembali Edit Form</span>
                            </button>
                        )}
                    </div>

                    {!showPreview ? (
                        /* ================= FORM INPUT GAMBAR ================= */
                        <div className="space-y-8 bg-white p-6 rounded-lg shadow-lg border border-gray-200">

                            {/* 1. Upload Gambar Display (Multiple) */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold text-[#1a1a1a]">
                                    Gambar Display <span className="text-xs font-normal text-gray-500">(Bisa pilih lebih dari 1 gambar)</span>
                                </label>
                                <div className="flex flex-wrap gap-4 items-center">
                                    <label className="flex flex-col items-center justify-center w-32 h-32 border border-dashed border-gray-500 rounded-lg cursor-pointer hover:border-[#F06A00] hover:bg-orange-50/30 transition shadow-sm group">
                                        <Upload className="text-gray-400 group-hover:text-[#F06A00] mb-1.5 transition-colors" size={22} />
                                        <span className="text-xs font-medium text-gray-500 group-hover:text-[#F06A00] transition-colors">Pilih File</span>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => handleMultipleUpload(e, setDisplayImages)}
                                        />
                                    </label>
                                    {displayImages.map((img, idx) => (
                                        <div key={idx} className="relative w-32 h-32 border border-gray-200 rounded-lg overflow-hidden group shadow-sm bg-gray-50">
                                            <img src={img} alt="Display" className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(idx, displayImages, setDisplayImages)}
                                                className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 text-white cursor-pointer"
                                            >
                                                <Trash2 size={18} className="text-rose-400" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 2. Upload Detail Bordir (Multiple) */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold text-[#1a1a1a]">
                                    Detail Bordir / Sablon <span className="text-xs font-normal text-gray-500">(Bisa pilih lebih dari 1 gambar)</span>
                                </label>
                                <div className="flex flex-wrap gap-4 items-center">
                                    <label className="flex flex-col items-center justify-center w-32 h-32 border border-dashed border-gray-500 rounded-lg cursor-pointer hover:border-[#F06A00] hover:bg-orange-50/30 transition shadow-sm group">
                                        <Upload className="text-gray-400 group-hover:text-[#F06A00] mb-1.5 transition-colors" size={22} />
                                        <span className="text-xs font-medium text-gray-500 group-hover:text-[#F06A00] transition-colors">Pilih File</span>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => handleMultipleUpload(e, setBorderImages)}
                                        />
                                    </label>
                                    {borderImages.map((img, idx) => (
                                        <div key={idx} className="relative w-32 h-32 border border-gray-200 rounded-lg overflow-hidden group shadow-sm bg-gray-50">
                                            <img src={img} alt="Bordir" className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(idx, borderImages, setBorderImages)}
                                                className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 text-white cursor-pointer"
                                            >
                                                <Trash2 size={18} className="text-rose-400" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Upload Size Card (Single) */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold text-[#1a1a1a]">
                                    Gambar Size Card <span className="text-xs font-normal text-gray-500">(Maksimal 1 gambar ukuran)</span>
                                </label>
                                <div className="flex gap-4 items-center">
                                    {!sizeCardImage ? (
                                        <label className="flex flex-col items-center justify-center w-32 h-32 border border-dashed border-gray-500 rounded-lg cursor-pointer hover:border-[#F06A00] hover:bg-orange-50/30 transition shadow-sm group">
                                            <Upload className="text-gray-400 group-hover:text-[#F06A00] mb-1.5 transition-colors" size={22} />
                                            <span className="text-xs font-medium text-gray-500 group-hover:text-[#F06A00] transition-colors">Pilih File</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => handleSingleUpload(e, setSizeCardImage)}
                                            />
                                        </label>
                                    ) : (
                                        <div className="relative w-32 h-32 border border-gray-200 rounded-lg overflow-hidden group shadow-sm bg-gray-50">
                                            <img src={sizeCardImage} alt="Size Card" className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => setSizeCardImage(null)}
                                                className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 text-white cursor-pointer"
                                            >
                                                <Trash2 size={18} className="text-rose-400" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Bahan
                                    </label>
                                    <input
                                        value={bahan}
                                        onChange={(e) => setBahan(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="Contoh: Cotton Combed 30s"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Kode
                                    </label>
                                    <input
                                        value={kode}
                                        onChange={(e) => setKode(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="Kode Produk"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold mb-2">
                                        Link Google Drive
                                    </label>
                                    <input
                                        value={linkGdrive}
                                        onChange={(e) => setLinkGdrive(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2"
                                        placeholder="https://drive.google.com/..."
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold mb-2">
                                        Alamat Pengiriman
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={alamat}
                                        onChange={(e) => setAlamat(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold mb-2">
                                        Keterangan SPK
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={keteranganSPK}
                                        onChange={(e) => setKeteranganSPK(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2"
                                    />
                                </div>

                            </div>

                            {/* Tombol Lanjut ke Preview */}
                            <div className="pt-5 border-t border-gray-100 flex justify-end">
                                <button
                                    onClick={() => setShowPreview(true)}
                                    disabled={displayImages.length === 0 && borderImages.length === 0 && !sizeCardImage}
                                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#F06A00] text-white font-medium text-sm hover:bg-[#d65f00] disabled:bg-gray-300 disabled:opacity-50 transition shadow-sm cursor-pointer"
                                >
                                    <Eye size={16} />
                                    <span>Pratinjau & Download SPK</span>
                                    <ArrowRight size={16} className="ml-1" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* ================= HALAMAN PREVIEW & DOWNLOAD ================= */
                        <div className="space-y-4">
                            {/* Panel Informasi Atas */}
                            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-[#d65f00] font-medium flex items-center justify-between">
                                <span>Dokumen PDF berhasil dimuat. Silakan periksa kembali tata letak sebelum mengunduh atau mencetak dokumen.</span>
                            </div>

                            {/* PDF Live Viewer Screen */}
                            <div className="w-full h-[680px] border border-gray-300 rounded-lg overflow-hidden bg-gray-100 shadow-lg">
                                <PDFViewer width="100%" height="100%" className="border-none">
                                    <SPKDocument
                                        order={order as any}
                                        displayImages={displayImages}
                                        borderImages={borderImages}
                                        sizeCardImage={sizeCardImage}
                                        bahan={bahan}
                                        kode={kode}
                                        keteranganAdmin={keteranganSPK}
                                        linkGdrive={linkGdrive}
                                        alamat={alamat}
                                    />
                                </PDFViewer>
                            </div>
                        </div>
                    )}

                </div>
            </section>
        </main>
    );
}