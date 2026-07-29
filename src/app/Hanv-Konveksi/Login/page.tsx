"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
    Eye,
    EyeOff,
    User,
    Lock,
    ArrowLeft,
    CheckCircle2,
    XCircle,
    Loader2,
    ShieldCheck,
    Sparkles,
    Package,
} from "lucide-react";

export default function UserLoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [mode, setMode] = useState<"login" | "register">("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" }>({
        show: false,
        message: "",
        type: "success",
    });

    const triggerToast = (message: string, type: "success" | "error") => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3000);
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await fetch("/api/login", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password, role: "user" }),
            });
            const data = await res.json();
            if (!data.success) {
                triggerToast(data.message || "Login gagal", "error");
                return;
            }
            triggerToast("Login berhasil", "success");
            const next = searchParams.get("next") || "/Hanv-Konveksi/Pesan";
            setTimeout(() => router.push(next), 800);
        } catch {
            triggerToast("Terjadi kesalahan jaringan", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            triggerToast("Konfirmasi password tidak cocok", "error");
            return;
        }

        try {
            setLoading(true);
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();
            if (!data.success) {
                triggerToast(data.message || "Registrasi gagal", "error");
                return;
            }
            triggerToast("Registrasi berhasil, silakan login", "success");
            setMode("login");
            setPassword("");
            setConfirmPassword("");
        } catch {
            triggerToast("Terjadi kesalahan jaringan", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-gray-200 flex items-center justify-center px-4 py-16">

            {/* Dekorasi blur lembut di background */}
            <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#E96209]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#2B6EBC]/10 blur-3xl" />

            {/* TOAST */}
            {toast.show && (
                <div
                    className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-white shadow-xl transition-all duration-300 animate-in slide-in-from-top-2
                    ${toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"}`}
                >
                    {toast.type === "success" ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                    ) : (
                        <XCircle className="h-5 w-5 shrink-0" />
                    )}
                    {toast.message}
                </div>
            )}

            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
                <div className="grid md:grid-cols-2">

                    {/* PANEL KIRI */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#E96209] via-[#d95a08] to-[#b63d00] p-10 text-white md:flex">

                        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/20" />
                        <div className="absolute -bottom-14 -left-10 w-60 h-60 rounded-full bg-black/30" />
                        {/* Aksen dekoratif */}
                        <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
                        <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                                    <Package className="h-5 w-5" />
                                </div>
                                <span className="text-sm font-bold tracking-wide">HANV KONVEKSI</span>
                            </div>

                            <h1 className="mt-10 text-3xl font-bold leading-tight">
                                Halo, pelanggan HANV
                            </h1>
                            <p className="mt-3 max-w-xs text-sm leading-6 text-orange-50/90">
                                Masuk atau daftar untuk memesan produk custom dengan mudah, cepat, dan terpercaya.
                            </p>
                        </div>

                        <div className="relative z-10 space-y-4">
                            <FeatureItem
                                icon={Sparkles}
                                title="Custom sesuai kebutuhan"
                                desc="Pilih desain, ukuran, dan detail produk Anda sendiri"
                            />
                            <FeatureItem
                                icon={ShieldCheck}
                                title="Aman & terpercaya"
                                desc="Data pesanan Anda tersimpan dengan aman"
                            />
                        </div>
                    </div>

                    {/* PANEL KANAN — FORM */}
                    <div className="p-8 sm:p-10">
                        <div className="flex rounded-full bg-gray-100 p-1 mb-8">
                            <button
                                type="button"
                                onClick={() => setMode("login")}
                                className={`flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer
                                ${mode === "login" ? "bg-[#E96209] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                            >
                                Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setMode("register")}
                                className={`flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer
                                ${mode === "register" ? "bg-[#E96209] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                            >
                                Daftar
                            </button>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900">
                            {mode === "login" ? "Masuk ke akun Anda" : "Buat akun baru"}
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            {mode === "login"
                                ? "Gunakan akun yang sudah Anda daftarkan"
                                : "Daftar sekarang untuk mulai memesan"}
                        </p>

                        <form onSubmit={mode === "login" ? handleLogin : handleRegister} className="mt-7 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Username
                                </label>
                                <div className="relative">
                                    <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-[#E96209] focus:ring-4 focus:ring-[#E96209]/10"
                                        placeholder="Masukkan username"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-12 text-sm outline-none transition-all focus:border-[#E96209] focus:ring-4 focus:ring-[#E96209]/10"
                                        placeholder="Masukkan password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition-colors hover:text-gray-600"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4.5 w-4.5" />
                                        ) : (
                                            <Eye className="h-4.5 w-4.5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {mode === "register" && (
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Konfirmasi Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-[#E96209] focus:ring-4 focus:ring-[#E96209]/10"
                                            placeholder="Ulangi password"
                                        />
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E96209] py-3.5 font-semibold text-white transition-all duration-200 hover:bg-[#c4520a] hover:shadow-lg hover:shadow-[#E96209]/25 disabled:opacity-70 disabled:hover:shadow-none cursor-pointer"
                            >
                                {loading && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
                                {loading ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar"}
                            </button>
                        </form>

                        <div className="mt-7 flex items-center justify-center gap-2 text-sm text-gray-500">
                            <ArrowLeft className="h-4 w-4" />
                            <Link href="/Hanv-Konveksi/Beranda" className="font-semibold text-[#E96209] hover:underline">
                                Kembali ke beranda
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FeatureItem({
    icon: Icon,
    title,
    desc,
}: {
    icon: React.ElementType;
    title: string;
    desc: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                <Icon className="h-4.5 w-4.5" />
            </div>
            <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-orange-50/80">{desc}</p>
            </div>
        </div>
    );
}