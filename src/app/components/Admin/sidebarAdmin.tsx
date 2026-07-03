"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Settings,
    LogOut,
    Menu,
    X,
    ShoppingBag,
    ClipboardCheck,
    CheckCircle2,
    Package,
    PlusCircle,
    LayoutDashboard
} from "lucide-react";

export default function SidebarAdmin() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const getLinkClass = (path: string) => {
        const baseClass = "flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 group";
        const isActive = pathname === path;

        return isActive
            ? `${baseClass} bg-[#E96209] text-white shadow-md shadow-orange-500/20`
            : `${baseClass} text-[#fafafa] hover:bg-[#E96209]/50`;
    };

    const handleLogout = async () => {
        const confirmLogout = window.confirm("Apakah Anda yakin ingin keluar?");
        if (!confirmLogout) return;

        try {
            const res = await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
            });
            const data = await res.json();

            if (data.success) {
                router.replace("/Admin/Login");
                router.refresh();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan.");
        }
    };

    return (
        <>
            <div className="lg:hidden fixed top-3.5 left-4 z-30 flex items-center">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer transition-colors"
                >
                    {isOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 z-20 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`
                fixed top-0 lg:top-16 left-0 h-full bg-[#2B6EBC] border-r border-[#fafafa] z-20 
                flex flex-col justify-between w-64 p-4 pb-20 lg:pb-6 transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0
            `}>
                <div className="space-y-6">

                    {/* KATEGORI: HANV KONVEKSI */}
                    <div>
                        <p className="px-3 pt-10 lg:pt-4 text-xl font-semibold text-[#fafafa] uppercase tracking-wider mb-2">
                            HANV Konveksi
                        </p>
                        <div className="space-y-1 ">
                            <Link
                                href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk"
                                className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk")}
                            >
                                <ShoppingBag size={18} className="opacity-80 group-hover:scale-105 transition-transform" />
                                <span className="text-[16px]">Pesanan Masuk</span>
                            </Link>
                            <Link
                                href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima"
                                className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima")}
                            >
                                <ClipboardCheck size={18} className="opacity-80 group-hover:scale-105 transition-transform" />
                                <span className="text-[16px]">Pesanan Diterima</span>
                            </Link>
                            <Link
                                href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai"
                                className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai")}
                            >
                                <CheckCircle2 size={18} className="opacity-80 group-hover:scale-105 transition-transform" />
                                <span className="text-[16px]">Pesanan Selesai</span>
                            </Link>
                        </div>
                    </div>

                    {/* KATEGORI: HANV CLOTHING */}
                    <div>
                        <p className="px-3 text-xl font-semibold text-[#fafafa] uppercase tracking-wider mb-2">
                            HANV Clothing
                        </p>
                        <div className="space-y-1">
                            <Link
                                href="/Admin/Hanv/Hanv-Clothing/Produk"
                                className={getLinkClass("/Admin/Hanv/Hanv-Clothing/Produk")}
                            >
                                <Package size={18} className="opacity-80 group-hover:scale-105 transition-transform" />
                                <span className="text-[16px]">Daftar Produk</span>
                            </Link>
                            <Link
                                href="/Admin/Hanv/Hanv-Clothing/Tambah-Produk"
                                className={getLinkClass("/Admin/Hanv/Hanv-Clothing/Tambah-Produk")}
                            >
                                <PlusCircle size={18} className="opacity-80 group-hover:scale-105 transition-transform" />
                                <span className="text-[16px]">Tambah Produk</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* --- BAGIAN BAWAH (SETTINGS & LOGOUT) --- */}
                <div className="border-t border-[#fafafa] pt-4 lg:pb-20 space-y-1">
                    <Link
                        href="/Admin/Hanv/Pengaturan"
                        className={getLinkClass("/Admin/Hanv/Pengaturan")}
                    >
                        <Settings size={18} className="opacity-80 group-hover:rotate-45 transition-transform duration-300" />
                        <span>Pengaturan</span>
                    </Link>

                    {/* Tombol Keluar */}
                    <button
                        onClick={handleLogout}
                        className="cursor-pointer flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all duration-200 group"
                    >
                        <LogOut
                            size={18}
                            className="text-rose-400 group-hover:translate-x-0.5 transition-transform"
                        />
                        <span>Keluar Akun</span>
                    </button>
                </div>
            </aside>
        </>
    );
}