"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

type WhatsappButtonProps = {
    phoneNumber: string; // format: 628123456789 (tanpa +, tanpa spasi/strip)
    message?: string;
};

export default function WhatsappButton({
    phoneNumber,
    message = "Halo, saya ingin bertanya tentang produk HANV Konveksi",
}: WhatsappButtonProps) {
    const [showTooltip, setShowTooltip] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Muncul dengan sedikit delay biar ada efek "pop-in" saat halaman dimuat
        const timer = setTimeout(() => setIsVisible(true), 600);

        // Tooltip otomatis muncul sekali setelah beberapa detik, lalu hilang sendiri
        const tooltipTimer = setTimeout(() => setShowTooltip(true), 1800);
        const hideTooltipTimer = setTimeout(() => setShowTooltip(false), 6000);

        return () => {
            clearTimeout(timer);
            clearTimeout(tooltipTimer);
            clearTimeout(hideTooltipTimer);
        };
    }, []);

    const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div
            className={`fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex items-center gap-3 transition-all duration-500
            ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
            {/* TOOLTIP */}
            {showTooltip && (
                <div className="relative hidden sm:flex items-center rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-lg animate-in fade-in slide-in-from-right-2">
                    Butuh bantuan? Chat kami
                    <button
                        onClick={() => setShowTooltip(false)}
                        className="ml-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                        aria-label="Tutup tooltip"
                    >
                        <X className="h-3.5 w-3.5" />
                    </button>
                    {/* Ekor tooltip */}
                    <div className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-white" />
                </div>
            )}

            {/* TOMBOL WA */}
            <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowTooltip(false)}
                aria-label="Chat WhatsApp Admin"
                className="group relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/50"
            >
                {/* Efek pulse/ping halus */}
                <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping-slow" />

                <MessageCircle
                    className="relative z-10 h-7 w-7 md:h-8 md:w-8 fill-white text-white"
                    strokeWidth={0}
                />
            </a>
        </div >
    );
}