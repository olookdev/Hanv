"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import NotificationBell from "@/app/components/Konveksi/notificationBell";

export default function NavbarKonveksi() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    // 1. Mencegah / mengunci scroll halaman utama saat dropdown terbuka di HP
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        // Membersihkan efek jika komponen tiba-tiba hilang/unmount
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    // Otomatis menutup dropdown jika pengguna berpindah halaman
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        const checkLogin = () => {
            const hasSessionCookie = document.cookie.split(";").some((cookie) => {
                const [name] = cookie.trim().split("=");
                return name === "auth_status" || name === "token";
            });
            setIsLoggedIn(hasSessionCookie);
        };

        checkLogin();
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("focus", checkLogin);
        window.addEventListener("storage", checkLogin);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("focus", checkLogin);
            window.removeEventListener("storage", checkLogin);
        };
    }, []);

    const handleLogout = async () => {
        try {
            await fetch("/api/logout", { method: "POST", credentials: "include" });
            setIsLoggedIn(false);
            router.replace("/Hanv-Konveksi/Login");
        } catch (error) {
            console.error(error);
        }
    };

    const getLinkClass = (path: string | string[]) => {
        const baseClass = "transition-all hover:text-[#E96209] hover:font-bold";
        const activeClass = "text-[#E96209] font-bold";
        const inactiveClass = "text-gray-900 font-medium";
        const isActive = Array.isArray(path) ? path.includes(pathname) : pathname === path;

        return `${baseClass} ${isActive ? activeClass : inactiveClass}`;
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 transition-opacity duration-300 md:hidden ${isOpen ? "opacity-100 pointer-events-auto z-10" : "opacity-0 pointer-events-none -z-10"
                    }`}
                onClick={() => setIsOpen(false)} // Opsional: Klik area gelap untuk menutup menu
            />

            {/* 3. NAVBAR UTAMA (Diberikan z-20 agar posisinya berada di atas overlay tameng) */}
            <nav className={`fixed w-full z-50 shadow-sm transition-all duration-300 py-2 ${isScrolled ? "bg-[#fafafa]/80 backdrop-blur-md" : "bg-[#fafafa]"
                }`}>
                <div className="mx-auto px-4 flex flex-wrap md:grid md:grid-cols-3 items-center justify-between">

                    {/* 1. LOGO (Kiri) */}
                    <div className="flex items-center justify-start">
                        <img src="/Logo/logo.png" alt="Logo" className="h-10" />
                    </div>

                    {/* 2. TOMBOL HAMBURGER */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none"
                    >
                        <span className="sr-only">Open main menu</span>
                        {isOpen ? (
                            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1l15 12m0-12L1 13" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                            </svg>
                        )}
                    </button>

                    {/* CONTAINER KONTEN DROPDOWN */}
                    <div
                        id="navbar-menu"
                        className={`w-full md:contents transition-all duration-500 ease-in-out overflow-hidden md:max-h-none md:opacity-100 ${isOpen
                            ? "max-h-100 opacity-100 mt-4 md:mt-0"
                            : "max-h-0 opacity-0 md:max-h-none"
                            }`}
                    >
                        {/* 3. LINK NAVIGASI */}
                        <div className="flex flex-col md:flex-row justify-start md:justify-center gap-3 md:gap-3 lg:gap-6 w-full whitespace-nowrap">
                            <Link href="/Hanv-Konveksi/Beranda" className={getLinkClass("/Hanv-Konveksi/Beranda")}>
                                Beranda
                            </Link>
                            <Link href="/Hanv-Konveksi/Katalog" className={getLinkClass([
                                "/Hanv-Konveksi/Katalog",
                                "/Hanv-Konveksi/Katalog/T-Shirt",
                                "/Hanv-Konveksi/Katalog/PDH",
                                "/Hanv-Konveksi/Katalog/Jacket",
                                "/Hanv-Konveksi/Katalog/Sport",
                                "/Hanv-Konveksi/Katalog/Jas",
                                "/Hanv-Konveksi/Katalog/Vest",
                                "/Hanv-Konveksi/Katalog/Merchs",
                            ])}>
                                Katalog
                            </Link>
                            <Link href="/Hanv-Konveksi/Pesan" className={getLinkClass("/Hanv-Konveksi/Pesan")}>
                                Pesan
                            </Link>
                            <Link href="/Hanv-Konveksi/Riwayat" className={getLinkClass("/Hanv-Konveksi/Riwayat")}>
                                Riwayat
                            </Link>
                            <Link href="/Hanv-Konveksi/Tentang-Kami" className={getLinkClass("/Hanv-Konveksi/Tentang-Kami")}>
                                Tentang Kami
                            </Link>

                        </div>


                        <div className="flex items-center justify-start md:justify-end gap-2 border-t pt-3 mt-4 md:mt-0 md:border-none md:pt-0 w-full">
                            <Link href="/Hanv-Clothing/Beranda" className={getLinkClass("/Hanv-Clothing/Beranda")}>
                                HANV Clothing
                            </Link>
                            <div className="relative -top-2">
                                <p className="bg-[#E96209] px-1 rounded-lg text-[#fafafa] text-[9px]">Baru</p>
                            </div>
                            {isLoggedIn ? (

                                <>
                                    <NotificationBell />
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="rounded-full border border-[#E96209] px-3 py-1.5 text-sm font-semibold text-[#E96209] hover:bg-[#E96209] hover:text-white"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/Hanv-Konveksi/Login"
                                    className="rounded-full bg-[#E96209] px-3 py-1.5 text-sm font-semibold text-white"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>

                </div>
            </nav>
        </>
    );
}