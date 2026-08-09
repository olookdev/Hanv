"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import NavbarAdmin from "@/app/components/Admin/navbarAdmin";
import SidebarAdmin from "@/app/components/Admin/sidebarAdmin";
import DetailPesanan from "@/app/components/Admin/detailPesanan";
import {
    Check,
    X,
    Eye,
    ChevronLeft,
    ChevronRight, Search, ChevronDown, SlidersHorizontal,
    LoaderCircle,
    Calendar,
    CalendarClock,
} from "lucide-react";

type Order = {
    id: string;
    createdAt: string;
    deadline: string | null;
    namaPemesan: string;
    namaInstansi: string | null;
    nomorTelepon: string;
    produk: string;
    qtyMerch: number | null;
    fuzzyScore: number | null;
    fuzzyStatus: string | null;
    items: {
        qty: number;
    }[];
};

type SortOrder = "terbaru" | "terlama";

export default function PesananMasuk() {
    const [data, setData] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [openDetail, setOpenDetail] = useState(false);
    const [loadingId, setLoadingId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    // ==== SEARCH & FILTER STATE ====
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState<SortOrder>("terbaru");
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const filterRef = useRef<HTMLDivElement>(null);

    const ITEMS_PER_PAGE = 7;

    useEffect(() => {
        fetchOrders();
    }, []);

    // Tutup dropdown filter saat klik di luar area-nya
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
                setShowFilterMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Reset ke halaman 1 setiap kali search/filter berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, sortOrder]);

    async function fetchOrders() {
        try {
            setLoading(true);
            const res = await fetch("/api/order");
            const json = await res.json();
            setData(json.data || []);
        } catch (err) {
            console.error("Gagal mengambil data:", err);
        } finally {
            setLoading(false);
        }
    }

    const getTotalQty = (order: Order) => {
        if (order.qtyMerch) return order.qtyMerch;
        return order.items.reduce((total, item) => total + item.qty, 0);
    };

    // ==== FILTER (search) + SORT + PAGINATION, digabung dalam satu useMemo ====
    const { paginatedData, totalPages, visiblePages, totalFiltered } = useMemo(() => {
        // 1. SEARCH — cari di nama, instansi, produk, dan nomor telepon
        const query = searchQuery.trim().toLowerCase();

        let filtered = data;

        if (query) {
            filtered = data.filter((item) => {
                return (
                    item.namaPemesan.toLowerCase().includes(query) ||
                    (item.namaInstansi ?? "").toLowerCase().includes(query) ||
                    item.produk.toLowerCase().includes(query) ||
                    item.nomorTelepon.toLowerCase().includes(query)
                );
            });
        }

        // 2. SORT — berdasarkan tanggal terbaru/terlama
        const sorted = [...filtered].sort((a, b) => {
            const dateA = new Date(a.createdAt).getTime();
            const dateB = new Date(b.createdAt).getTime();
            return sortOrder === "terbaru" ? dateB - dateA : dateA - dateB;
        });

        // 3. PAGINATION
        const totalDocs = sorted.length;
        const pages = Math.ceil(totalDocs / ITEMS_PER_PAGE) || 1;
        const safePage = Math.min(currentPage, pages);

        const slicedData = sorted.slice(
            (safePage - 1) * ITEMS_PER_PAGE,
            safePage * ITEMS_PER_PAGE
        );

        const maxPagesToShow = 6;
        let startPage = Math.max(1, safePage - Math.floor(maxPagesToShow / 2));
        let endPage = startPage + maxPagesToShow - 1;

        if (endPage > pages) {
            endPage = pages;
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        const pagesArray = Array.from(
            { length: endPage - startPage + 1 },
            (_, index) => startPage + index
        );

        return {
            paginatedData: slicedData,
            totalPages: pages,
            visiblePages: pagesArray,
            totalFiltered: totalDocs,
        };
    }, [data, currentPage, searchQuery, sortOrder]);

    async function handleDelete(id: string) {
        const confirmDelete = window.confirm("Yakin ingin menghapus pesanan ini?");
        if (!confirmDelete) return;

        try {
            setDeletingId(id);
            const res = await fetch(`/api/order/${id}`, { method: "DELETE" });
            const json = await res.json();

            if (json.success) {
                setData((prevData) => prevData.filter((item) => item.id !== id));
            } else {
                alert("Gagal menghapus");
            }
        } catch (err) {
            console.error(err);
        } finally {
            setDeletingId(null);
        }
    }

    async function handleApprove(id: string) {
        const confirmApprove = window.confirm("Terima pesanan ini?");
        if (!confirmApprove) return;

        try {
            const res = await fetch(`/api/order/${id}/diterima`, { method: "PATCH" });
            const json = await res.json();

            if (json.success) {
                await fetchOrders();
            } else {
                alert(json.message);
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan");
        }
    }

    const handleDetail = async (id: string) => {
        try {
            setLoadingId(id);
            const res = await fetch(`/api/order/${id}`);
            const json = await res.json();

            if (!json.success) {
                alert("Gagal mengambil detail pesanan.");
                return;
            }

            setSelectedOrder(json.data);
            setOpenDetail(true);
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan.");
        } finally {
            setLoadingId(null);
        }
    };

    const filterOptions: { value: SortOrder; label: string; icon: typeof Calendar }[] = [
        { value: "terbaru", label: "Pesanan Terbaru", icon: CalendarClock },
        { value: "terlama", label: "Pesanan Terlama", icon: Calendar },
    ];

    const activeFilterLabel = filterOptions.find((f) => f.value === sortOrder)?.label ?? "Filter";

    return (
        <main className="bg-[#fafafa] ">
            <NavbarAdmin />
            <SidebarAdmin />

            <section className="flex-1 lg:pl-54 pt-15  transition-all duration-300">
                <div className="px-2 py-4 sm:p-6 md:p-4">
                    <div className="mb-4">
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Pesanan Masuk</h1>
                    </div>

                    <div className="flex gap-x-4 justify-between">
                        <div className="relative w-full sm:w-80 group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 group-focus-within:text-[#1a1a1a] transition-colors duration-200">
                                <Search size={18} />
                            </span>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama, instansi, produk, atau kontak..."
                                className="w-full rounded-lg pl-10 pr-9 py-2 bg-white border border-gray-500 text-sm text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all duration-200 shadow-sm"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        {/* FILTER DROPDOWN */}
                        <div className="relative" ref={filterRef}>
                            <button
                                onClick={() => setShowFilterMenu((prev) => !prev)}
                                className="flex items-center justify-between w-40 sm:w-48 px-4 py-2 bg-white rounded-lg border border-gray-500 text-sm font-medium text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] transition-all duration-200 shadow-sm cursor-pointer"
                            >
                                <div className="flex items-center gap-2 truncate">
                                    <SlidersHorizontal size={16} className="text-gray-400 shrink-0" />
                                    <span className="truncate">{activeFilterLabel}</span>
                                </div>
                                <ChevronDown
                                    size={16}
                                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${showFilterMenu ? "rotate-180" : ""}`}
                                />
                            </button>

                            {showFilterMenu && (
                                <div className="absolute right-0 z-20 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg overflow-hidden">
                                    {filterOptions.map((option) => {
                                        const Icon = option.icon;
                                        const isActive = sortOrder === option.value;

                                        return (
                                            <button
                                                key={option.value}
                                                onClick={() => {
                                                    setSortOrder(option.value);
                                                    setShowFilterMenu(false);
                                                }}
                                                className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer
                                                ${isActive ? "bg-[#F06A00]/10 text-[#F06A00] font-semibold" : "text-[#1a1a1a] hover:bg-gray-50"}`}
                                            >
                                                <Icon size={16} className="shrink-0" />
                                                {option.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Info hasil pencarian */}
                    {!loading && searchQuery && (
                        <p className="mt-3 text-xs text-gray-500">
                            Menampilkan {totalFiltered} hasil untuk &quot;{searchQuery}&quot;
                        </p>
                    )}

                    <div className="w-full pt-5">
                        <div className="overflow-x-auto shadow-lg min-h-100 flex flex-col justify-between bg-white rounded-lg">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center flex-1 h-64 gap-2">
                                    <LoaderCircle className="animate-spin text-[#F06A00]" size={32} />
                                    <p className="text-sm text-gray-500">Memuat data pesanan...</p>
                                </div>
                            ) : totalFiltered === 0 ? (
                                <div className="flex flex-col items-center justify-center flex-1 h-64 gap-2">
                                    <Search className="text-gray-300" size={32} />
                                    <p className="text-sm text-gray-500">
                                        {searchQuery
                                            ? `Tidak ada pesanan yang cocok dengan "${searchQuery}"`
                                            : "Belum ada pesanan masuk"}
                                    </p>
                                </div>
                            ) : (
                                <table className="w-full min-w-225">
                                    <thead>
                                        <tr className="bg-[#F06A00] text-white">
                                            <th className="rounded-tl-lg border-b border-[#1a1a1a] px-3 py-4 text-center">No</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Tanggal</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Deadline</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Nama</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Instansi</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Kontak</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Produk</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">QTY</th>
                                            <th className="border-b border-[#1a1a1a] px-3 py-4 text-center">Kelayakan</th>
                                            <th className="rounded-tr-lg border-b border-[#1a1a1a] px-3 py-4 text-center">Aksi</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {paginatedData.map((item, index) => (
                                            <tr key={item.id} className="h-14.25 hover:bg-gray-50">
                                                <td className="border-b border-gray-400 p-4 text-center">
                                                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                                                </td>
                                                <td className="border-b border-gray-400 p-4 text-center">
                                                    {new Date(item.createdAt).toLocaleDateString("id-ID")}
                                                </td>
                                                <td className="border-b border-gray-400 p-4 text-center">
                                                    {item.deadline
                                                        ? new Date(item.deadline).toLocaleDateString("id-ID")
                                                        : "-"}
                                                </td>
                                                <td className="border-b border-gray-400 p-4 text-center">{item.namaPemesan}</td>
                                                <td className="border-b border-gray-400 p-4 text-center">{item.namaInstansi ?? "-"}</td>
                                                <td className="border-b border-gray-400 p-4 text-center">
                                                    <a
                                                        href={`https://wa.me/${item.nomorTelepon.startsWith('0') ? '62' + item.nomorTelepon.slice(1) : item.nomorTelepon}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-500 hover:underline"
                                                    >
                                                        {item.nomorTelepon}
                                                    </a>
                                                </td>
                                                <td className="border-b border-gray-400 p-4 text-center">{item.produk}</td>
                                                <td className="border-b border-gray-400 p-4 text-center font-semibold">{getTotalQty(item)}</td>
                                                <td className="border-b border-gray-400 p-4 text-center">

                                                    {item.fuzzyStatus === "LAYAK_DIPROSES" && (
                                                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700  text-[9px] md:text-xs font-semibold">
                                                            Layak
                                                        </span>
                                                    )}

                                                    {item.fuzzyStatus === "PERLU_REVISI" && (
                                                        <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-[9px] md:text-xs font-semibold">
                                                            Revisi
                                                        </span>
                                                    )}

                                                    {item.fuzzyStatus === "TIDAK_LAYAK" && (
                                                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-[9px] md:text-xs font-semibold">
                                                            Tidak Layak
                                                        </span>
                                                    )}

                                                </td>
                                                <td className="border-b border-gray-400 p-4">
                                                    <div className="flex justify-center gap-3">
                                                        <button onClick={() => handleDetail(item.id)} disabled={loadingId === item.id}>
                                                            {loadingId === item.id ? (
                                                                <LoaderCircle size={18} className="animate-spin text-blue-600" />
                                                            ) : (
                                                                <Eye size={18} className="text-blue-600 cursor-pointer" />
                                                            )}
                                                        </button>
                                                        <button onClick={() => handleApprove(item.id)} className="hover:scale-110 transition cursor-pointer">
                                                            <Check size={18} className="text-green-600" />
                                                        </button>
                                                        <button onClick={() => handleDelete(item.id)} disabled={deletingId === item.id} className="hover:scale-110 transition disabled:opacity-50 cursor-pointer">
                                                            <X size={18} className="text-red-500" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}

                                        {paginatedData.length < ITEMS_PER_PAGE &&
                                            Array.from({ length: ITEMS_PER_PAGE - paginatedData.length }).map((_, i) => (
                                                <tr key={`empty-${i}`} className="h-14.25">
                                                    <td colSpan={9} className="border-b border-transparent">&nbsp;</td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            )}
                        </div>

                        {/* PAGINATION PANEL */}
                        {!loading && totalFiltered > 0 && (
                            <div className="mt-4 flex justify-center items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="h-10 w-10 rounded border shadow-sm bg-white flex items-center justify-center disabled:opacity-50 cursor-pointer"
                                >
                                    <ChevronLeft size={18} />
                                </button>

                                {visiblePages.map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`h-10 w-10 rounded border shadow-sm font-semibold transition cursor-pointer
                                    ${currentPage === page ? "bg-[#F06A00] text-white" : "bg-white"}`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="h-10 w-10 rounded border shadow-sm bg-white flex items-center justify-center disabled:opacity-50 cursor-pointer"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            <DetailPesanan
                open={openDetail}
                order={selectedOrder}
                onClose={() => {
                    setOpenDetail(false);
                    setSelectedOrder(null);
                }}
            />
        </main>
    );
}