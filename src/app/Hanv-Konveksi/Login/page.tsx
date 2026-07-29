"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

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
        <div className="min-h-screen bg-[#f7f7f7] flex items-center justify-center px-4 py-16">
            {toast.show && (
                <div className={`fixed top-5 right-5 z-50 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"}`}>
                    {toast.message}
                </div>
            )}

            <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">
                <div className="grid md:grid-cols-2">
                    <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-[#E96209] to-[#b63d00] p-10 text-white">
                        <h1 className="text-3xl font-bold">Halo, pelanggan HANV</h1>
                        <p className="mt-3 text-sm leading-6 text-orange-100">
                            Masuk atau daftar untuk memesan produk custom dengan mudah.
                        </p>
                    </div>

                    <div className="p-8 sm:p-10">
                        <div className="flex rounded-full bg-gray-100 p-1 mb-6">
                            <button
                                type="button"
                                onClick={() => setMode("login")}
                                className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${mode === "login" ? "bg-[#E96209] text-white" : "text-gray-600"}`}
                            >
                                Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setMode("register")}
                                className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${mode === "register" ? "bg-[#E96209] text-white" : "text-gray-600"}`}
                            >
                                Daftar
                            </button>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            {mode === "login" ? "Masuk ke akun Anda" : "Buat akun baru"}
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            {mode === "login"
                                ? "Gunakan akun yang sudah Anda daftarkan"
                                : "Daftar sekarang untuk mulai memesan"}
                        </p>

                        <form onSubmit={mode === "login" ? handleLogin : handleRegister} className="mt-6 space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-[#E96209] focus:outline-none"
                                    placeholder="Masukkan username"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 text-sm focus:border-[#E96209] focus:outline-none"
                                        placeholder="Masukkan password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"
                                    >
                                        {showPassword ? "Sembunyikan" : "Lihat"}
                                    </button>
                                </div>
                            </div>

                            {mode === "register" && (
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">Konfirmasi Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-[#E96209] focus:outline-none"
                                        placeholder="Ulangi password"
                                    />
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-xl bg-[#E96209] py-3 font-semibold text-white transition hover:bg-[#c4520a] disabled:opacity-70"
                            >
                                {loading ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar"}
                            </button>
                        </form>

                        <div className="mt-6 text-center text-sm text-gray-500">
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
