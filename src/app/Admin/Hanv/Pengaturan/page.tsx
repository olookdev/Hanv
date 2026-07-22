"use client";

import { useEffect, useState } from "react";
import NavbarAdmin from "@/app/components/Admin/navbarAdmin";
import SidebarAdmin from "@/app/components/Admin/sidebarAdmin";
import {
    UserCircle2,
    KeyRound,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertCircle,
    Loader2,
} from "lucide-react";

type AlertState = {
    type: "success" | "error";
    message: string;
} | null;

export default function Settings() {
    const [currentUsername, setCurrentUsername] = useState<string>("");
    const [loadingProfile, setLoadingProfile] = useState(true);

    // Form: ganti username
    const [passwordForUsername, setPasswordForUsername] = useState("");
    const [usernameBaru, setUsernameBaru] = useState("");
    const [showPasswordForUsername, setShowPasswordForUsername] = useState(false);
    const [usernameLoading, setUsernameLoading] = useState(false);
    const [usernameAlert, setUsernameAlert] = useState<AlertState>(null);

    // Form: ganti password
    const [passwordLama, setPasswordLama] = useState("");
    const [passwordBaru, setPasswordBaru] = useState("");
    const [passwordBaruUlang, setPasswordBaruUlang] = useState("");
    const [showPasswordLama, setShowPasswordLama] = useState(false);
    const [showPasswordBaru, setShowPasswordBaru] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordAlert, setPasswordAlert] = useState<AlertState>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/pengaturan/me");
                const data = await res.json();

                if (data.success) {
                    setCurrentUsername(data.admin.username);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoadingProfile(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChangeUsername = async (e: React.FormEvent) => {
        e.preventDefault();
        setUsernameAlert(null);
        setUsernameLoading(true);

        try {
            const res = await fetch("/api/pengaturan/change-username", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    passwordSaatIni: passwordForUsername,
                    usernameBaru,
                }),
            });

            const data = await res.json();

            if (data.success) {
                setUsernameAlert({ type: "success", message: data.message });
                setCurrentUsername(usernameBaru);
                setPasswordForUsername("");
                setUsernameBaru("");
            } else {
                setUsernameAlert({ type: "error", message: data.message });
            }
        } catch (err) {
            console.error(err);
            setUsernameAlert({ type: "error", message: "Terjadi kesalahan pada server" });
        } finally {
            setUsernameLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordAlert(null);
        setPasswordLoading(true);

        try {
            const res = await fetch("/api/pengaturan/change-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    passwordLama,
                    passwordBaru,
                    passwordBaruUlang,
                }),
            });

            const data = await res.json();

            if (data.success) {
                setPasswordAlert({ type: "success", message: data.message });
                setPasswordLama("");
                setPasswordBaru("");
                setPasswordBaruUlang("");
            } else {
                setPasswordAlert({ type: "error", message: data.message });
            }
        } catch (err) {
            console.error(err);
            setPasswordAlert({ type: "error", message: "Terjadi kesalahan pada server" });
        } finally {
            setPasswordLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#f5f6f8]">
            <NavbarAdmin />
            <SidebarAdmin />

            <section className="min-h-screen flex-1 pt-15 transition-all duration-300 lg:pl-65">
                <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:px-8">

                    {/* HEADER */}
                    <div className="mb-8">
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1e1e1e]">
                            Pengaturan Akun
                        </h1>
                        <p className="mt-1 text-sm text-[#6b6b6b]">
                            Kelola informasi login dan keamanan akun admin Anda
                        </p>
                    </div>

                    {/* PROFIL SAAT INI */}
                    <div className="mb-6 flex items-center gap-4 rounded-2xl border border-[#eee] bg-white p-5 md:p-6 shadow-sm">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#2B6EBC]/10">
                            <UserCircle2 className="h-8 w-8 text-[#2B6EBC]" />
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-[#6b6b6b]">
                                Login sebagai
                            </p>
                            <p className="text-lg font-bold text-[#1e1e1e]">
                                {loadingProfile ? (
                                    <span className="inline-block h-5 w-32 animate-pulse rounded bg-[#eee]" />
                                ) : (
                                    currentUsername
                                )}
                            </p>
                        </div>
                    </div>

                    {/* GANTI USERNAME */}
                    <form
                        onSubmit={handleChangeUsername}
                        className="mb-6 rounded-2xl border border-[#eee] bg-white p-5 md:p-8 shadow-sm"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E96209]/10">
                                <UserCircle2 className="h-5 w-5 text-[#E96209]" />
                            </div>
                            <div>
                                <h2 className="text-base md:text-lg font-bold text-[#1e1e1e]">
                                    Ganti Username
                                </h2>
                                <p className="text-xs md:text-sm text-[#6b6b6b]">
                                    Masukkan password saat ini untuk konfirmasi
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 max-w-md">
                            <PasswordField
                                label="Password Saat Ini"
                                value={passwordForUsername}
                                onChange={setPasswordForUsername}
                                show={showPasswordForUsername}
                                toggleShow={() => setShowPasswordForUsername((p) => !p)}
                            />

                            <TextField
                                label="Username Baru"
                                value={usernameBaru}
                                onChange={setUsernameBaru}
                                placeholder="Masukkan username baru"
                            />
                        </div>

                        {usernameAlert && <AlertBox alert={usernameAlert} />}

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={usernameLoading}
                                className="flex items-center gap-2 rounded-xl bg-[#E96209] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9530a] disabled:opacity-50"
                            >
                                {usernameLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                                {usernameLoading ? "Menyimpan..." : "Simpan Username"}
                            </button>
                        </div>
                    </form>

                    {/* GANTI PASSWORD */}
                    <form
                        onSubmit={handleChangePassword}
                        className="rounded-2xl border border-[#eee] bg-white p-5 md:p-8 shadow-sm"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2B6EBC]/10">
                                <KeyRound className="h-5 w-5 text-[#2B6EBC]" />
                            </div>
                            <div>
                                <h2 className="text-base md:text-lg font-bold text-[#1e1e1e]">
                                    Ganti Password
                                </h2>
                                <p className="text-xs md:text-sm text-[#6b6b6b]">
                                    Minimal 8 karakter, gunakan kombinasi yang kuat
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 max-w-2xl">
                            <div className="md:col-span-2">
                                <PasswordField
                                    label="Password Lama"
                                    value={passwordLama}
                                    onChange={setPasswordLama}
                                    show={showPasswordLama}
                                    toggleShow={() => setShowPasswordLama((p) => !p)}
                                />
                            </div>

                            <PasswordField
                                label="Password Baru"
                                value={passwordBaru}
                                onChange={setPasswordBaru}
                                show={showPasswordBaru}
                                toggleShow={() => setShowPasswordBaru((p) => !p)}
                            />

                            <PasswordField
                                label="Ulangi Password Baru"
                                value={passwordBaruUlang}
                                onChange={setPasswordBaruUlang}
                                show={showPasswordBaru}
                                toggleShow={() => setShowPasswordBaru((p) => !p)}
                            />
                        </div>

                        {passwordAlert && <AlertBox alert={passwordAlert} />}

                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => {
                                    setPasswordLama("");
                                    setPasswordBaru("");
                                    setPasswordBaruUlang("");
                                    setPasswordAlert(null);
                                }}
                                className="rounded-xl border-2 border-[#3f3f3f]/20 px-6 py-2.5 text-sm font-semibold text-[#1e1e1e] transition-colors hover:bg-[#fafafa]"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={passwordLoading}
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#2B6EBC] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2B6EBC]/85 disabled:opacity-50"
                            >
                                {passwordLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                                {passwordLoading ? "Menyimpan..." : "Simpan Password"}
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}

function TextField({
    label,
    value,
    onChange,
    placeholder,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#1e1e1e]">
                {label}
            </label>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-[#ddd] p-3 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/30"
            />
        </div>
    );
}

function PasswordField({
    label,
    value,
    onChange,
    show,
    toggleShow,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    show: boolean;
    toggleShow: () => void;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#1e1e1e]">
                {label}
            </label>
            <div className="relative">
                <input
                    type={show ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full rounded-xl border border-[#ddd] p-3 pr-11 text-sm outline-none transition focus:border-[#2B6EBC] focus:ring-2 focus:ring-[#2B6EBC]/30"
                />
                <button
                    type="button"
                    onClick={toggleShow}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6b6b] hover:text-[#1e1e1e]"
                    tabIndex={-1}
                >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </div>
        </div>
    );
}

function AlertBox({ alert }: { alert: { type: "success" | "error"; message: string } }) {
    const isSuccess = alert.type === "success";

    return (
        <div
            className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-sm font-medium max-w-md
            ${isSuccess ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
        >
            {isSuccess ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {alert.message}
        </div>
    );
}