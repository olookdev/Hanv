"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    FolderOpen
} from "lucide-react";



export default function SidebarAdmin() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const getLinkClass = (path: string | string[]) => {
        const baseClass = "transition-all hover:text-[#fafafa] hover:font-bold";
        const activeClass = "text-[#fafafa] font-bold bg-[#E96209]";
        const inactiveClass = "text-[#fafafa] font-medium";
        const isActive = Array.isArray(path) ? path.includes(pathname) : pathname === path;

        return `${baseClass} ${isActive ? activeClass : inactiveClass}`;
    };

    const handleLogout = async () => {
        const confirmLogout = window.confirm(
            "Apakah Anda yakin ingin keluar?"
        );

        if (!confirmLogout) return;

        try {
            const res = await fetch("/api/logout", {
                method: "POST",
            });

            const data = await res.json();

            if (data.success) {
                // DIUBAH: Diarahkan ke rute login yang baru sesuai struktur folder Anda
                router.replace("/Admin/Login");
            } else {
                alert("Gagal logout: " + (data.message || "Terjadi kesalahan"));
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan jaringan. Gagal logout.");
        }
    };

    return (
        <>
            {/* --- TOMBOL BURGER (Hanya muncul di Mobile/Layar Kecil) --- */}
            <div className={`lg:hidden transition-transform duration-300 ease-in-out fixed top-1 left-0 z-30 flex items-center justify-between ${isOpen ? "hidden" : "block"}`}>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 focus:outline-none cursor-pointer"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-20 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`
                fixed top-0 lg:top-13 left-0 h-full bg-[#2B6EBC] border-r border-[#2B6EBC] z-30 flex flex-col justify-between w-55 p-x pb-15 transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0
            `}>
                <div className="text-[#fafafa]">
                    <div className="flex items-center justify-center pt-10 pb-2 border-b border-[#fafafa]">

                        <h1 className="text-xl font-bold tracking-tight">HANV Konveksi</h1>
                    </div>

                    <div className="flex flex-col pt-5 space-y-2 pr-5">
                        <Link
                            href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk"
                            className={`${getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk")} pl-7 py-2 rounded-r-lg`}
                        >
                            Pesanan masuk
                        </Link>
                        <Link
                            href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima"
                            className={`${getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Diterima")} pl-7 py-2 rounded-r-lg`}
                        >
                            Pesanan diterima
                        </Link>
                        <Link
                            href="/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai"
                            className={`${getLinkClass("/Admin/Hanv/Hanv-Konveksi/Pesanan-Selesai")} pl-7 py-2 rounded-r-lg`}
                        >
                            Pesanan Selesai
                        </Link>
                    </div>

                    <div className="flex items-center justify-center pt-10 pb-2 border-b border-[#fafafa]">

                        <h1 className="text-xl font-bold  tracking-tight">HANV Clothing</h1>
                    </div>

                    <div className="flex flex-col pt-5 space-y-2 pr-5">
                        <Link
                            href="/Admin/Hanv/Hanv-Clothing/Produk"
                            className={`${getLinkClass("/Admin/Hanv/Hanv-Clothing/Produk")} pl-7 py-2 rounded-r-lg`}
                        >
                            Produk
                        </Link>
                        <Link
                            href="/Admin/Hanv/Hanv-Clothing/Tambah-Produk"
                            className={`${getLinkClass("/Admin/Hanv/Hanv-Clothing/Tambah-Produk")} pl-7 py-2 rounded-r-lg`}
                        >
                            Tambah Produk
                        </Link>
                    </div>
                </div>


                <div className="border-t border-white/20 pt-4 px-2 space-y-2">
                    <a href="/Admin/Hanv/Pengaturan"

                        className="cursor-pointer flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-[#fafafa] hover:bg-white/10 rounded-xl transition-all duration-200 group"
                    >
                        <Settings size={18} className="text-[#fafafa] group-hover:scale-110 transition-transform" />
                        <span>Settings</span>
                    </a>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="cursor-pointer flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 group"
                    >
                        <LogOut
                            size={18}
                            className="text-red-400 group-hover:translate-x-1 transition-transform"
                        />
                        <span>Keluar Akun</span>
                    </button>

                </div>
            </aside>
        </>
    );
}