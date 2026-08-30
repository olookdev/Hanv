import Link from "next/link";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import RiwayatList from "@/app/components/Konveksi/riwayatList";
import { Package } from "lucide-react";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(token, secret);
        if (payload.role !== "user") {
            return null;
        }

        return payload as { id: string; username: string; role: string };
    } catch {
        return null;
    }
}

export default async function RiwayatPage() {
    const user = await getCurrentUser();

    if (!user) {
        return (
            <main className="bg-[#fafafa]">
                <div className="flex flex-col min-h-screen bg-[#fafafa]">
                    <NavbarKonveksi />

                    {/* Tambahkan flex-1, justify-center, dan items-center di sini */}
                    <div className="flex flex-1 justify-center items-center px-4">
                        <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[#E96209]/20 bg-white p-8 text-center shadow-sm">
                            <h1 className="text-2xl font-bold text-gray-900">Riwayat Pesanan</h1>
                            <p className="mt-3 text-gray-600">Silakan login terlebih dahulu untuk melihat riwayat pesanan Anda.</p>
                            <Link
                                href="/Hanv-Konveksi/Login"
                                className="mt-6 inline-flex rounded-full bg-[#E96209] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d05508] transition-colors"
                            >
                                Ke Halaman Login
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    const orders = await prisma.order.findMany({
        where: {
            userId: user.id,
        },
        include: {
            items: true,
            personalData: true,
            notifications: {
                orderBy: { createdAt: "desc" },
                take: 1,
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    const formatDate = (value: Date | string) =>
        new Date(value).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });

    const getStatusColor = (status: string) => {
        switch (status) {
            case "APPROVED":
                return "bg-emerald-100 text-emerald-700";
            case "FINISHED":
                return "bg-sky-100 text-sky-700";
            default:
                return "bg-amber-100 text-amber-700";
        }
    };

    return (
        <main className="bg-[#fafafa]">
            <NavbarKonveksi />
            <div className="min-h-screen bg-[#fafafa] px-4 py-24">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between md:p-8">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E96209]">
                                Riwayat Pesanan
                            </p>
                            <h1 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">
                                Pesanan yang pernah Anda buat
                            </h1>
                            <p className="mt-2 text-sm md:text-base text-gray-500">
                                Semua pesanan Anda tersimpan di sini untuk memudahkan pengecekan.
                            </p>
                            {orders.length > 0 && (
                                <p className="mt-3 text-xs font-medium text-gray-400">
                                    Total {orders.length} pesanan
                                </p>
                            )}
                        </div>

                        <Link
                            href="/Hanv-Konveksi/Pesan"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E96209] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#c9550a] hover:shadow-md"
                        >
                            Pesan Lagi
                        </Link>
                    </div>

                    {orders.length === 0 ? (
                        <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E96209]/30 bg-white p-12 text-center shadow-sm">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E96209]/10">
                                <Package className="h-8 w-8 text-[#E96209]" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Belum ada riwayat pesanan</h2>
                            <p className="mt-2 max-w-sm text-sm text-gray-500">
                                Pesanan yang Anda buat nanti akan muncul di halaman ini. Yuk mulai buat pesanan pertama Anda.
                            </p>
                            <Link
                                href="/Hanv-Konveksi/Pesan"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E96209] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9550a]"
                            >
                                Buat Pesanan
                            </Link>
                        </div>
                    ) : (
                        <RiwayatList
                            initialOrders={orders.map((o) => ({
                                ...o,
                                createdAt: o.createdAt.toISOString(),
                                personalData: o.personalData.map((pd) => ({
                                    ...pd,
                                    fields: typeof pd.fields === 'string' ? JSON.parse(pd.fields) : (pd.fields as Record<string, string> | null),
                                })),
                                notifications: o.notifications.map((n) => ({
                                    ...n,
                                    createdAt: n.createdAt.toISOString(),
                                })),
                            }))}
                        />
                    )}
                </div>
            </div>
        </main>
    );
}
