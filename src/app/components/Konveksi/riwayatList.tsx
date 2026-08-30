"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Package,
    Calendar,
    Building2,
    Layers,
    Clock,
    CheckCircle2,
    Sparkles,
    AlertTriangle,
    PencilLine,
    ArrowRight,
    Eye,
    X,
    User,
    Phone,
    Paintbrush,
    Palette,
    Type,
    Link as LinkIcon,
    MessageSquare,
} from "lucide-react";

type OrderItem = {
    id: string;
    lengan: string | null;
    ukuran: string;
    qty: number;
};

type PersonalDataItem = {
    id: string;
    lengan: string | null;
    ukuran: string | null;
    itemIndex: number | null;
    fields: Record<string, string> | null;
};

export type Order = {
    id: string;
    namaPemesan: string;
    namaInstansi: string | null;
    nomorTelepon: string;
    sablonBordir: string;
    kodeWarna: string | null;
    jenisFont: string | null;
    kancing: string | null;
    resleting: string | null;
    furing: string | null;
    kantong: string | null;
    linkDesain: string | null;
    keterangan: string | null;
    produk: string;
    kategori: string;
    qtyMerch: number | null;
    status: string;
    createdAt: string;
    items: OrderItem[];
    personalData: PersonalDataItem[];
    notifications: {
        id: string;
        title: string;
        message: string;
        type: string;
        createdAt: string;
    }[];
};

export default function RiwayatList({ initialOrders }: { initialOrders: Order[] }) {
    const router = useRouter();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const formatDate = (value: string) =>
        new Date(value).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });

    const statusConfig: Record<string, { label: string; color: string; dot: string; icon: React.ElementType }> = {
        APPROVED: {
            label: "Disetujui",
            color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
            dot: "bg-emerald-500",
            icon: CheckCircle2,
        },
        FINISHED: {
            label: "Selesai",
            color: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
            dot: "bg-sky-500",
            icon: Sparkles,
        },
        REVISI: {
            label: "Perlu Revisi",
            color: "bg-red-50 text-red-700 ring-1 ring-red-200",
            dot: "bg-red-500",
            icon: AlertTriangle,
        },
        PENDING: {
            label: "Menunggu",
            color: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
            dot: "bg-amber-500",
            icon: Clock,
        },
    };

    const getStatus = (status: string) => statusConfig[status] ?? statusConfig.PENDING;

    return (
        <>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {initialOrders.map((order) => {
                    const totalQty = order.items.reduce((sum, item) => sum + item.qty, 0);
                    const canEdit = order.status === "REVISI";
                    const status = getStatus(order.status);
                    const StatusIcon = status.icon;

                    return (
                        <article
                            key={order.id}
                            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className={`h-1 w-full ${status.dot}`} />

                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E96209]/10">
                                            <Package className="h-5 w-5 text-[#E96209]" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                                #{order.id.slice(0, 8).toUpperCase()}
                                            </p>
                                            <h3 className="truncate text-base font-bold text-gray-900">
                                                {order.produk}
                                            </h3>
                                        </div>
                                    </div>

                                    <span
                                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}
                                    >
                                        <StatusIcon className="h-3.5 w-3.5" />
                                        {status.label}
                                    </span>
                                </div>

                                <div className="mt-5 space-y-3 border-t border-gray-100 pt-4 text-sm">
                                    <DetailRow icon={Layers} label="Kategori" value={order.kategori} />
                                    <DetailRow icon={Package} label="Jumlah" value={`${totalQty} item`} />
                                    <DetailRow icon={Calendar} label="Tanggal" value={formatDate(order.createdAt)} />
                                    {order.namaInstansi && (
                                        <DetailRow icon={Building2} label="Instansi" value={order.namaInstansi} />
                                    )}
                                </div>

                                {/* Catatan admin — hanya tampil kalau status REVISI atau DITOLAK dan ada notifikasi */}
                                {(order.status === "REVISI" || order.status === "DITOLAK") && order.notifications[0] && (
                                    <div className="mt-4 rounded-xl bg-red-50 border border-red-100 p-3">
                                        <p className="text-xs font-semibold text-red-700 mb-1">
                                            {order.notifications[0].title}
                                        </p>
                                        <p className="text-xs text-red-600 leading-relaxed line-clamp-2">
                                            {order.notifications[0].message}
                                        </p>
                                    </div>
                                )}

                                <div className="mt-5 flex gap-2">
                                    <button
                                        onClick={() => setSelectedOrder(order)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-[#2B6EBC]/40 hover:bg-[#2B6EBC]/5 hover:text-[#2B6EBC] cursor-pointer"
                                    >
                                        <Eye className="h-4 w-4" />
                                        Lihat Detail
                                    </button>

                                    {canEdit && (
                                        <button
                                            onClick={() => router.push(`/Hanv-Konveksi/Pesan?editId=${order.id}`)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E96209] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9550a] cursor-pointer"
                                        >
                                            <PencilLine className="h-4 w-4" />
                                            Edit
                                        </button>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {selectedOrder && (
                <DetailModal
                    order={selectedOrder}
                    onClose={() => setSelectedOrder(null)}
                    getStatus={getStatus}
                    formatDate={formatDate}
                />
            )}
        </>
    );
}

function DetailRow({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ElementType;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center gap-2.5 text-gray-600">
            <Icon className="h-4 w-4 shrink-0 text-gray-400" />
            <span className="text-gray-400">{label}:</span>
            <span className="truncate font-medium text-gray-800">{value}</span>
        </div>
    );
}

function DetailModal({
    order,
    onClose,
    getStatus,
    formatDate,
}: {
    order: Order;
    onClose: () => void;
    getStatus: (status: string) => {
        label: string;
        color: string;
        dot: string;
        icon: React.ElementType;
    };
    formatDate: (value: string) => string;
}) {
    const status = getStatus(order.status);
    const StatusIcon = status.icon;
    const totalQty = order.items.reduce((sum, item) => sum + item.qty, 0);

    // Kumpulkan nama kolom personalisasi unik (dari semua fields)
    const personalColumns = Array.from(
        new Set(
            order.personalData.flatMap((p) => (p.fields ? Object.keys(p.fields) : []))
        )
    );

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-8"
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                {/* HEADER */}
                <div className="flex items-start justify-between gap-4 border-b border-gray-100 p-5 md:p-6">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E96209]/10">
                            <Package className="h-6 w-6 text-[#E96209]" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                #{order.id.slice(0, 8).toUpperCase()}
                            </p>
                            <h2 className="truncate text-lg md:text-xl font-bold text-gray-900">
                                {order.produk}
                            </h2>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* BODY - scrollable */}
                <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6">

                    {/* STATUS + INFO UMUM */}
                    <div className="flex flex-wrap items-center gap-3">
                        <span
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
                        >
                            <StatusIcon className="h-3.5 w-3.5" />
                            {status.label}
                        </span>
                        <span className="text-xs text-gray-400">
                            Dipesan pada {formatDate(order.createdAt)}
                        </span>
                    </div>
                    {/* CATATAN ADMIN */}
                    {(order.status === "REVISI" || order.status === "DITOLAK") && order.notifications[0] && (
                        <section>
                            <div className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-100 p-4">
                                <AlertTriangle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" />
                                <div>
                                    <h3 className="text-sm font-bold text-red-700 mb-1">
                                        {order.notifications[0].title}
                                    </h3>
                                    <p className="text-sm text-red-600 leading-relaxed">
                                        {order.notifications[0].message}
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* INFO PEMESAN */}
                    <section>
                        <h3 className="mb-3 text-sm font-bold text-gray-900">Informasi Pemesan</h3>
                        <div className="grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                            <ModalRow icon={User} label="Nama Pemesan" value={order.namaPemesan} />
                            <ModalRow icon={Phone} label="Nomor Telepon" value={order.nomorTelepon} />
                            {order.namaInstansi && (
                                <ModalRow icon={Building2} label="Instansi" value={order.namaInstansi} />
                            )}
                            <ModalRow icon={Layers} label="Kategori" value={order.kategori} />
                        </div>
                    </section>

                    {/* SPESIFIKASI DESAIN */}
                    <section>
                        <h3 className="mb-3 text-sm font-bold text-gray-900">Spesifikasi Desain</h3>
                        <div className="grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                            <ModalRow icon={Paintbrush} label="Sablon / Bordir" value={order.sablonBordir} />
                            {order.kodeWarna && <ModalRow icon={Palette} label="Kode Warna" value={order.kodeWarna} />}
                            {order.jenisFont && <ModalRow icon={Type} label="Jenis Font" value={order.jenisFont} />}
                            {order.kancing && <ModalRow icon={Layers} label="Kancing" value={order.kancing} />}
                            {order.resleting && <ModalRow icon={Layers} label="Resleting" value={order.resleting} />}
                            {order.furing && <ModalRow icon={Layers} label="Furing" value={order.furing} />}
                            {order.kantong && <ModalRow icon={Layers} label="Kantong" value={order.kantong} />}
                            {order.linkDesain && (
                                <a
                                    href={order.linkDesain}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm font-medium text-[#2B6EBC] hover:underline"
                                >
                                    <LinkIcon className="h-4 w-4 shrink-0" />
                                    Lihat Link Desain
                                </a>
                            )}
                        </div>

                        {order.keterangan && (
                            <div className="mt-3 flex gap-2 rounded-xl bg-gray-50 p-4">
                                <MessageSquare className="h-4 w-4 shrink-0 text-gray-400 mt-0.5" />
                                <p className="text-sm text-gray-700">{order.keterangan}</p>
                            </div>
                        )}
                    </section>

                    {/* RINCIAN ITEM / UKURAN */}
                    <section>
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-gray-900">Rincian Ukuran</h3>
                            <span className="text-xs font-semibold text-gray-500">
                                Total: {order.qtyMerch ?? totalQty} item
                            </span>
                        </div>

                        {order.items.length > 0 ? (
                            <div className="overflow-hidden rounded-xl border border-gray-100">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-500">
                                        <tr>
                                            <th className="p-3 text-left font-semibold">Lengan</th>
                                            <th className="p-3 text-left font-semibold">Ukuran</th>
                                            <th className="p-3 text-right font-semibold">Qty</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {order.items.map((item) => (
                                            <tr key={item.id} className="border-t border-gray-100">
                                                <td className="p-3 text-gray-700">{item.lengan ?? "-"}</td>
                                                <td className="p-3 text-gray-700">{item.ukuran}</td>
                                                <td className="p-3 text-right font-semibold text-gray-900">{item.qty}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-400">Tidak ada rincian ukuran untuk pesanan ini.</p>
                        )}
                    </section>

                    {/* DATA PERSONALISASI */}
                    {order.personalData.length > 0 && personalColumns.length > 0 && (
                        <section>
                            <h3 className="mb-3 text-sm font-bold text-gray-900">Data Personalisasi</h3>
                            <div className="overflow-x-auto rounded-xl border border-gray-100">
                                <table className="w-full min-w-max text-sm">
                                    <thead className="bg-gray-50 text-gray-500">
                                        <tr>
                                            <th className="p-3 text-left font-semibold">No</th>
                                            {order.items.length > 0 && (
                                                <>
                                                    <th className="p-3 text-left font-semibold">Lengan</th>
                                                    <th className="p-3 text-left font-semibold">Ukuran</th>
                                                </>
                                            )}
                                            {personalColumns.map((col) => (
                                                <th key={col} className="p-3 text-left font-semibold whitespace-nowrap">
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {order.personalData.map((p, i) => (
                                            <tr key={p.id} className="border-t border-gray-100">
                                                <td className="p-3 text-gray-500">{i + 1}</td>
                                                {order.items.length > 0 && (
                                                    <>
                                                        <td className="p-3 text-gray-700">{p.lengan ?? "-"}</td>
                                                        <td className="p-3 text-gray-700">{p.ukuran ?? "-"}</td>
                                                    </>
                                                )}
                                                {personalColumns.map((col) => (
                                                    <td key={col} className="p-3 text-gray-700 whitespace-nowrap">
                                                        {p.fields?.[col] || "-"}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}
                </div>

                {/* FOOTER */}
                <div className="border-t border-gray-100 p-4 md:p-5">
                    <button
                        onClick={onClose}
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}

function ModalRow({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ElementType;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-start gap-2.5">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
            <div className="min-w-0">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="truncate text-sm font-medium text-gray-800">{value}</p>
            </div>
        </div>
    );
}