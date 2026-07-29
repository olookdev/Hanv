"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    User,
    Lock,
    Eye,
    EyeOff,
    CheckCircle2,
    XCircle,
    Loader2,
    ShieldCheck,
    LayoutDashboard,
} from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" }>({
        show: false,
        message: "",
        type: "success",
    });

    const triggerToast = (message: string, type: "success" | "error") => {
        setToast({ show: true, message, type });

        setTimeout(() => {
            setToast((prev) => ({ ...prev, show: false }));
        }, 3000);
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await fetch("/api/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                    role: "admin",
                }),
            });

            const data = await res.json();

            if (!data.success) {
                triggerToast(data.message || "Username atau password salah!", "error");
                return;
            }

            triggerToast("Login berhasil! Mengalihkan...", "success");

            const redirectTo = searchParams.get("next") || "/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk";

            setTimeout(() => {
                router.push(redirectTo);
            }, 1500);

        } catch (error) {
            triggerToast("Terjadi kesalahan jaringan atau server", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative w-full min-h-screen bg-[#f1f3f6] flex items-center justify-center p-4 md:p-10 overflow-hidden">

            {/* Dekorasi blur lembut di background */}
            <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#2F6DBB]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#E96209]/10 blur-3xl" />

            {/* TOAST */}
            {toast.show && (
                <div
                    className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 animate-in slide-in-from-top-2
                    ${toast.type === "success" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`}
                >
                    {toast.type === "success" ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                    ) : (
                        <XCircle className="h-5 w-5 shrink-0" />
                    )}
                    <span className="text-sm font-semibold tracking-wide">{toast.message}</span>
                </div>
            )}

            <div className="relative z-10 w-full max-w-md md:max-w-4xl bg-white rounded-3xl shadow-2xl ring-1 ring-black/5 overflow-hidden flex flex-col md:flex-row">

                {/* Panel Kiri */}
                <div className="hidden md:flex md:w-1/2 relative flex-col justify-between overflow-hidden bg-linear-to-br from-[#2F6DBB] via-[#255a9c] to-[#1e4c87] px-10 py-12 text-white">

                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/20" />
                    <div className="absolute -bottom-14 -left-10 w-60 h-60 rounded-full bg-black/30" />

                    <div className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                                <LayoutDashboard className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold tracking-widest uppercase">Admin Panel</span>
                        </div>

                        <h1 className="mt-10 text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                            Selamat Datang Kembali
                        </h1>
                        <p className="mt-4 text-sm lg:text-base leading-relaxed text-blue-100/90 max-w-xs">
                            Kelola pesanan, pantau status produksi, dan atur seluruh operasional HANV Konveksi dalam satu dashboard.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-start gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                        <ShieldCheck className="h-5 w-5 shrink-0 text-blue-100" />
                        <p className="text-xs leading-relaxed text-blue-50/90">
                            Akses halaman ini terbatas hanya untuk administrator resmi HANV Konveksi.
                        </p>
                    </div>
                </div>

                {/* Panel Kanan — Form Login */}
                <div className="w-full md:w-1/2 flex flex-col justify-center p-8 sm:p-12 bg-white">

                    <div className="mb-8 text-center md:text-left">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                            Login Admin
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Masukkan kredensial Anda untuk mengakses dashboard
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Input Username */}
                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                                Username
                            </label>
                            <div className="relative">
                                <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Masukkan username Anda..."
                                    required
                                    className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#2F6DBB] focus:ring-4 focus:ring-[#2F6DBB]/10 transition-all bg-white text-gray-800 placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* Input Password */}
                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan password Anda..."
                                    required
                                    className="w-full border border-gray-300 rounded-xl pl-11 pr-12 py-3 text-sm focus:outline-none focus:border-[#2F6DBB] focus:ring-4 focus:ring-[#2F6DBB]/10 transition-all bg-white text-gray-800 placeholder-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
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

                        <div className="flex items-center justify-between pt-1 text-xs">
                            <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="rounded text-[#2F6DBB] focus:ring-0"
                                />
                                Ingat Saya
                            </label>
                            <a href="#" className="text-[#2F6DBB] hover:underline font-medium">
                                Lupa Password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#2F6DBB] hover:bg-[#205393] disabled:bg-blue-400 text-white font-bold py-3.5 rounded-xl mt-6 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.98] disabled:scale-100 transition-all cursor-pointer disabled:cursor-not-allowed tracking-wide flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span>MEMPROSES...</span>
                                </>
                            ) : (
                                "MASUK"
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-xs text-gray-400">
                        © {new Date().getFullYear()} HANV Konveksi. Seluruh hak cipta dilindungi.
                    </p>
                </div>
            </div>
        </div>
    );
}