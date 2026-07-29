"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, UserCircle2 } from "lucide-react";

export default function NavbarAdmin() {
    const [username, setUsername] = useState<string | null>(null);
    const [greeting, setGreeting] = useState("");

    useEffect(() => {
        const hour = new Date().getHours();
        setGreeting(hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam");




    }, []);

    return (
        <nav className="fixed top-0 left-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white/80 px-6 pl-16 shadow-sm backdrop-blur-md lg:pl-8">

            {/* KIRI: Brand */}
            <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2B6EBC]/10">
                    <LayoutDashboard size={16} className="text-[#2B6EBC]" />
                </div>
                <h1 className="text-base font-bold tracking-tight text-slate-800">
                    HANV Admin
                </h1>
            </div>

            {/* KANAN: Greeting + Profil */}
            <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                    <p className="text-xs text-slate-400">{greeting},</p>
                    <p className="-mt-0.5 text-sm font-semibold text-slate-800">
                        {username ?? "Admin"}
                    </p>
                </div>
            </div>
        </nav>
    );
}