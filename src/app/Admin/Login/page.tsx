"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [mode, setMode] = useState<"admin" | "user">("admin");
    const [userMode, setUserMode] = useState<"login" | "register">("login");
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
                    role: mode,
                }),
            });

            const data = await res.json();

            if (!data.success) {
                triggerToast(data.message || "Username atau password salah!", "error");
                return;
            }

            triggerToast("Login berhasil! Mengalihkan...", "success");

            const redirectTo = searchParams.get("next") || (mode === "admin" ? "/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk" : "/Hanv-Konveksi/Pesan");

            setTimeout(() => {
                router.push(redirectTo);
            }, 1500);

        } catch (error) {
            triggerToast("Terjadi kesalahan jaringan atau server", "error");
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
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await res.json();

            if (!data.success) {
                triggerToast(data.message || "Gagal mendaftar", "error");
                return;
            }

            triggerToast("Pendaftaran berhasil. Silakan login sebagai user.", "success");
            setMode("user");
            setPassword("");
            setConfirmPassword("");
        } catch {
            triggerToast("Terjadi kesalahan jaringan atau server", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-gray-200 flex items-center justify-center p-4 md:p-10 relative overflow-hidden">

            {/* POP-UP NOTIFIKASI KUSTOM (TOAST) */}
            {toast.show && (
                <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 transform translate-y-0 animate-bounce-short ${toast.type === "success"
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 text-white"
                    }`}
                >
                    {toast.type === "success" ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    )}
                    <span className="text-sm font-semibold tracking-wide">{toast.message}</span>
                </div>
            )}

            <div className="w-full max-w-md md:max-w-212.5 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row transition-all duration-300">

                {/* Panel Kiri (Welcome Banner) */}
                <div className="hidden md:flex md:w-1/2 bg-linear-to-br from-[#2F6DBB] to-[#1e4c87] text-white flex-col justify-center px-12 relative overflow-hidden">
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />

                    <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 tracking-wide z-10">
                        WELCOME :)
                    </h1>
                    <p className="text-sm lg:text-base leading-relaxed text-blue-100 z-10">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                        ad minim veniam, quis nostrud exercitation.
                    </p>
                </div>

                {/* Panel Kanan (Form Login) */}
                <div className="w-full md:w-1/2 flex flex-col justify-center p-8 sm:p-12 bg-gray-50">


                    <h2 className="text-3xl font-bold text-gray-800 text-center mb-4 tracking-tight">
                        {mode === "admin" ? "LOGIN" : (userMode === "login" ? "LOGIN USER" : "DAFTAR USER")}
                    </h2>


                    {mode === "user" && (
                        <div className="flex rounded-full bg-gray-200 p-1 mb-4">
                            <button
                                type="button"
                                onClick={() => setUserMode("login")}
                                className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${userMode === "login" ? "bg-[#2F6DBB] text-white" : "text-gray-600"}`}
                            >
                                Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setUserMode("register")}
                                className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${userMode === "register" ? "bg-[#2F6DBB] text-white" : "text-gray-600"}`}
                            >
                                Daftar
                            </button>
                        </div>
                    )}

                    <form onSubmit={mode === "admin" || userMode === "login" ? handleLogin : handleRegister} className="space-y-5">
                        {/* Input Username */}
                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Masukkan username Anda..."
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2F6DBB] focus:ring-4 focus:ring-[#2F6DBB]/10 transition-all bg-white text-gray-800 placeholder-gray-400"
                            />
                        </div>

                        {/* Input Password */}
                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan password Anda..."
                                    required
                                    className="w-full border border-gray-300 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-[#2F6DBB] focus:ring-4 focus:ring-[#2F6DBB]/10 transition-all bg-white text-gray-800 placeholder-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                                >
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {mode === "user" && userMode === "register" && (
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
                                    Konfirmasi Password
                                </label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Ulangi password Anda..."
                                    required={mode === "user"}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2F6DBB] focus:ring-4 focus:ring-[#2F6DBB]/10 transition-all bg-white text-gray-800 placeholder-gray-400"
                                />
                            </div>
                        )}

                        {mode === "admin" && (
                            <div className="flex items-center justify-between pt-1 text-xs">
                                <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
                                    <input type="checkbox" className="rounded text-[#2F6DBB] focus:ring-0" />
                                    Ingat Saya
                                </label>
                                <a href="#" className="text-[#2F6DBB] hover:underline font-medium">Lupa Password?</a>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#2F6DBB] hover:bg-[#205393] disabled:bg-blue-400 text-white font-bold py-3.5 rounded-xl mt-6 shadow-md shadow-blue-500/20 active:scale-[0.98] disabled:scale-100 transition-all cursor-pointer disabled:cursor-not-allowed tracking-wide flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    <span>MEMPROSES...</span>
                                </>
                            ) : (
                                mode === "admin" ? "MASUK ADMIN" : (userMode === "login" ? "MASUK USER" : "DAFTAR USER")
                            )}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}