import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function middleware(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;

    let isLoggedIn = false;
    let role: string | null = null;

    if (token) {
        try {
            const { payload } = await jwtVerify(token, secret);
            isLoggedIn = true;
            role = typeof payload.role === "string" ? payload.role : null;
        } catch {
            isLoggedIn = false;
            role = null;
        }
    }

    if (pathname.startsWith("/Admin/Login")) {
        if (isLoggedIn && role === "admin") {
            return NextResponse.redirect(
                new URL("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk", request.url)
            );
        }

        if (isLoggedIn && role === "user") {
            const logoutUrl = new URL("/Hanv-Konveksi/Login", request.url);
            logoutUrl.searchParams.set("message", "Silakan logout akun user terlebih dahulu sebelum masuk ke halaman admin");
            return NextResponse.redirect(logoutUrl);
        }

        return NextResponse.next();
    }

    if (pathname.startsWith("/Admin/Hanv")) {
        if (!isLoggedIn || role !== "admin") {
            return NextResponse.redirect(new URL("/Admin/Login", request.url));
        }
    }

    if (pathname === "/Hanv-Konveksi/Pesan") {
        if (!isLoggedIn || role !== "user") {
            const loginUrl = new URL("/Hanv-Konveksi/Login", request.url);
            loginUrl.searchParams.set("next", pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    if (pathname.startsWith("/Hanv-Konveksi/Login")) {
        if (isLoggedIn && role === "user") {
            return NextResponse.redirect(new URL("/Hanv-Konveksi/Pesan", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/Admin/Login",
        "/Admin/Hanv/:path*",
        "/Hanv-Konveksi/Pesan",
        "/Hanv-Konveksi/Login",
    ],
};