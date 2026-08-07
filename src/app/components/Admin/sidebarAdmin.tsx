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
    LayoutDashboard,
    Shirt,
} from "lucide-react";

export default function SidebarAdmin() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const getLinkClass = (path: string) => {
        const baseClass =
            "relative flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 group";
        const isActive = pathname === path;

        return isActive
            ? `${baseClass} bg-white text-[#2B6EBC] shadow-md`
            : `${baseClass} text-white/80 hover:bg-white/10 hover:text-white`;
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
            {/* TOMBOL TOGGLE MOBILE */}
            <div className="lg:hidden fixed top-3.5 left-4 z-30 flex items-center">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none cursor-pointer transition-colors"
                >
                    {isOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>

            {/* OVERLAY MOBILE */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 z-20 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside
                className={`
                fixed top-0 left-0 z-20 flex h-full w-54 flex-col justify-between mt-16 lg:mt-0
                bg-linear-to-b from-[#2B6EBC] to-[#204f8a] pb-6 shadow-xl transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                lg:top-16 lg:h-[calc(100%-4rem)] lg:translate-x-0
            `}
            >
                <div className="flex-1 overflow-y-auto">
                    {/* BRAND MARK */}
                    <div className="flex items-center gap-3 px-5 pb-5 pt-8 lg:pt-6">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                            <LayoutDashboard size={20} className="text-white" />
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-white">HANV Admin</p>
                            <p className="truncate text-[11px] text-white/60">Panel Manajemen</p>
                        </div>
                    </div>

                    <div className="mx-5 mb-5 h-px bg-white/10" />

                    <nav className="space-y-6 px-3">
                        {/* KATEGORI: HANV KONVEKSI */}
                        <div>
                            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-widest text-white/50">
                                HANV Konveksi
                            </p>
                            <div className="space-y-1">
                                <Link
                                    href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk"
                                    className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk")}
                                >
                                    <ShoppingBag
                                        size={18}
                                        className="shrink-0 opacity-90 transition-transform group-hover:scale-105"
                                    />
                                    <span className="text-sm">Pesanan Masuk</span>
                                </Link>
                                <Link
                                    href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima"
                                    className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima")}
                                >
                                    <ClipboardCheck
                                        size={18}
                                        className="shrink-0 opacity-90 transition-transform group-hover:scale-105"
                                    />
                                    <span className="text-sm">Pesanan Diterima</span>
                                </Link>
                                <Link
                                    href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai"
                                    className={getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai")}
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="shrink-0 opacity-90 transition-transform group-hover:scale-105"
                                    />
                                    <span className="text-sm">Pesanan Selesai</span>
                                </Link>
                            </div>
                        </div>

                        {/* KATEGORI: HANV CLOTHING */}
                        <div>
                            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-widest text-white/50">
                                HANV Clothing
                            </p>
                            <div className="space-y-1">
                                <Link
                                    href="/Admin/Hanv/Hanv-Clothing/Produk"
                                    className={getLinkClass("/Admin/Hanv/Hanv-Clothing/Produk")}
                                >
                                    <Package
                                        size={18}
                                        className="shrink-0 opacity-90 transition-transform group-hover:scale-105"
                                    />
                                    <span className="text-sm">Daftar Produk</span>
                                </Link>
                                <Link
                                    href="/Admin/Hanv/Hanv-Clothing/Tambah-Produk"
                                    className={getLinkClass("/Admin/Hanv/Hanv-Clothing/Tambah-Produk")}
                                >
                                    <PlusCircle
                                        size={18}
                                        className="shrink-0 opacity-90 transition-transform group-hover:scale-105"
                                    />
                                    <span className="text-sm">Tambah Produk</span>
                                </Link>
                            </div>
                        </div>
                    </nav>
                </div>

                {/* BAGIAN BAWAH */}
                <div className="mt-4 space-y-1 border-t border-white/10 px-3 pt-4 mb-15 md:mb-0">
                    <Link
                        href="/Admin/Hanv/Pengaturan"
                        className={getLinkClass("/Admin/Hanv/Pengaturan")}
                    >
                        <Settings
                            size={18}
                            className="shrink-0 opacity-90 transition-transform duration-300 group-hover:rotate-45"
                        />
                        <span className="text-sm">Pengaturan</span>
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-rose-200 transition-all duration-200 hover:bg-rose-500/15 hover:text-rose-100"
                    >
                        <LogOut
                            size={18}
                            className="shrink-0 transition-transform group-hover:translate-x-0.5"
                        />
                        <span>Keluar Akun</span>
                    </button>
                </div>
            </aside>
        </>
    );
}