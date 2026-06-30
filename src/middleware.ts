import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;

    // 1. Kondisi untuk Halaman Login (/Admin/Login)
    if (pathname.startsWith("/Admin/Login")) {
        // Jika admin SUDAH login (punya token) tapi iseng buka halaman login lagi,
        // langsung tendang ke dashboard utama
        if (token) {
            return NextResponse.redirect(
                new URL("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk", request.url)
            );
        }
        // Jika belum login, izinkan akses halaman login
        return NextResponse.next();
    }

    // 2. Kondisi untuk Semua Halaman Admin di dalam folder Hanv (/Admin/Hanv/...)
    if (pathname.startsWith("/Admin/Hanv")) {
        // Jika TIDAK memiliki token, tendang paksa ke halaman login
        if (!token) {
            return NextResponse.redirect(new URL("/Admin/Login", request.url));
        }
    }

    return NextResponse.next();
}

// 3. Daftarkan kedua rute tersebut di matcher agar diawasi oleh middleware
export const config = {
    matcher: [
        "/Admin/Login",       // Pantau rute login
        "/Admin/Hanv/:path*"  // Pantau semua sub-rute di dalam folder Hanv
    ],
};