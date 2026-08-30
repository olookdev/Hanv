// src/app/components/Customer/notificationBell.tsx

"use client";

import { useEffect, useState, useRef } from "react";
import {
    Bell,
    CheckCheck,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    Info,
    BellOff,
    Sparkles,
    Trash2,
} from "lucide-react";

type NotificationType = "ORDER_APPROVED" | "ORDER_REVISI" | "ORDER_DITOLAK" | "INFO";

type Notification = {
    id: string;
    orderId: string | null;
    title: string;
    message: string;
    type: NotificationType;
    isRead: boolean;
    createdAt: string;
};


const TYPE_CONFIG: Record<
    NotificationType,
    { badge: string; icon: React.ElementType; iconColor: string }
> = {
    ORDER_APPROVED: {
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
        icon: CheckCircle2,
        iconColor: "text-emerald-500",
    },
    ORDER_REVISI: {
        badge: "bg-amber-50 text-amber-700 border-amber-200/80",
        icon: AlertTriangle,
        iconColor: "text-amber-500",
    },
    ORDER_DITOLAK: {
        badge: "bg-rose-50 text-rose-700 border-rose-200/80",
        icon: XCircle,
        iconColor: "text-rose-500",
    },
    INFO: {
        badge: "bg-sky-50 text-sky-700 border-sky-200/80",
        icon: Info,
        iconColor: "text-sky-500",
    },
};


function formatRelativeTime(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Baru saja";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m yang lalu`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}j yang lalu`;
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

export default function NotificationBell() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    async function fetchNotifications() {
        try {
            const res = await fetch("/api/notifications");
            const json = await res.json();
            if (json.success) {
                setNotifications(json.data);
                setUnreadCount(json.unreadCount);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    async function handleMarkRead(id: string) {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
        await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    }

    async function handleMarkAllRead() {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        setUnreadCount(0);
        await fetch("/api/notifications/read-all", { method: "PATCH" });
    }

    async function handleDelete(id: string, e: React.MouseEvent) {
        e.stopPropagation();
        const prev = notifications;
        const target = prev.find((n) => n.id === id);

        setNotifications((p) => p.filter((n) => n.id !== id));
        if (target && !target.isRead) {
            setUnreadCount((c) => Math.max(0, c - 1));
        }

        const res = await fetch(`/api/notifications/${id}`, { method: "DELETE" });
        if (!res.ok) {
            setNotifications(prev);
            if (target && !target.isRead) {
                setUnreadCount((c) => c + 1);
            }
        }
    }

    async function handleClearAll() {
        const confirmed = window.confirm("Hapus semua notifikasi? Tindakan ini tidak bisa dibatalkan.");
        if (!confirmed) return;

        const prev = notifications;
        setNotifications([]);
        setUnreadCount(0);

        const res = await fetch("/api/notifications/clear", { method: "DELETE" });
        if (!res.ok) {
            setNotifications(prev);
        }
    }

    return (
        <div className="relative inline-block text-left" ref={containerRef}>

            <button
                onClick={() => setOpen((prev) => !prev)}
                className={`relative p-2.5 rounded-full transition-all duration-200 outline-none focus:ring-2 focus:ring-[#F06A00]/20 active:scale-95 ${open
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                    }`}
                aria-label="Notifikasi"
            >
                <Bell className="w-5 h-5 transition-transform duration-200 group-hover:rotate-12" />

                {/* Badge Unread */}
                {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-[#F06A00] text-white text-[10px] font-semibold rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center ring-2 ring-white shadow-sm animate-in zoom-in-50 duration-200">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </button>


            {open && (
                <div className="absolute right-0 mt-2 w-80 sm:w-110 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-900/10 z-50 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-150 transform origin-top-right">


                    <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-slate-800">Notifikasi</span>
                            {unreadCount > 0 && (
                                <span className="bg-[#F06A00]/10 text-[#F06A00] text-xs font-medium px-2 py-0.5 rounded-full">
                                    {unreadCount} Baru
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-1">
                            {unreadCount > 0 && (
                                <button
                                    onClick={handleMarkAllRead}
                                    className="text-xs font-medium text-[#F06A00] hover:text-[#d85e00] flex items-center gap-1 transition-colors px-2 py-1 rounded-md hover:bg-[#F06A00]/5"
                                >
                                    <CheckCheck className="w-3.5 h-3.5" />
                                    Tandai dibaca
                                </button>
                            )}
                            {notifications.length > 0 && (
                                <button
                                    onClick={handleClearAll}
                                    className="text-xs font-medium text-slate-500 hover:text-rose-600 flex items-center gap-1 transition-colors px-2 py-1 rounded-md hover:bg-rose-50"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Hapus semua
                                </button>
                            )}
                        </div>
                    </div>

                    {/* List Content */}
                    <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100 scrollbar-thin scrollbar-thumb-slate-200">
                        {loading ? (
                            // Skeleton Loading State
                            <div className="p-4 space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-3 animate-pulse">
                                        <div className="w-8 h-8 bg-slate-200 rounded-full shrink-0" />
                                        <div className="flex-1 space-y-2">
                                            <div className="h-3 bg-slate-200 rounded w-1/3" />
                                            <div className="h-3 bg-slate-100 rounded w-full" />
                                            <div className="h-2 bg-slate-100 rounded w-1/4" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : notifications.length === 0 ? (
                            // Empty State
                            <div className="py-12 px-4 text-center">
                                <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <BellOff className="w-6 h-6" />
                                </div>
                                <p className="text-sm font-medium text-slate-700">Belum ada notifikasi</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Pemberitahuan status pesanan kamu akan muncul di sini.
                                </p>
                            </div>
                        ) : (

                            notifications.map((n) => {
                                const config = TYPE_CONFIG[n.type] || TYPE_CONFIG.INFO;
                                const IconComponent = config.icon;

                                return (
                                    <div
                                        key={n.id}
                                        role="button"
                                        tabIndex={0}
                                        onClick={() => handleMarkRead(n.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                handleMarkRead(n.id);
                                            }
                                        }}
                                        className={`w-full text-left px-4 py-3.5 transition-all duration-150 flex gap-3 items-start group hover:bg-slate-50/80 cursor-pointer ${!n.isRead ? "bg-orange-50/30" : "opacity-85"
                                            }`}
                                    >
                                        <div className="mt-0.5 shrink-0">
                                            <div className={`p-1.5 rounded-full bg-slate-100/80 group-hover:bg-white transition-colors`}>
                                                <IconComponent className={`w-4 h-4 ${config.iconColor}`} />
                                            </div>
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                <span
                                                    className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${config.badge}`}
                                                >
                                                    {n.title}
                                                </span>

                                                <span className="text-[11px] text-slate-400 shrink-0">
                                                    {formatRelativeTime(n.createdAt)}
                                                </span>
                                            </div>

                                            <p className="text-xs text-slate-600 leading-relaxed break-words font-normal">
                                                {n.message}
                                            </p>
                                        </div>

                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            {!n.isRead && (
                                                <span className="w-2 h-2 rounded-full bg-[#F06A00] mt-2 ring-4 ring-orange-50" />
                                            )}
                                            <button
                                                onClick={(e) => handleDelete(n.id, e)}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-rose-50 text-slate-300 hover:text-rose-500"
                                                aria-label="Hapus notifikasi"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>


                    {notifications.length > 0 && (
                        <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 text-center">

                        </div>
                    )}
                </div>
            )}
        </div>
    );
}