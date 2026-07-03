import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function middleware(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;

    let isLoggedIn = false;

    if (token) {
        try {
            await jwtVerify(token, secret);
            isLoggedIn = true;
        } catch {
            isLoggedIn = false;
        }
    }

    if (pathname.startsWith("/Admin/Login")) {
        if (isLoggedIn) {
            return NextResponse.redirect(
                new URL("/Admin/Hanv/Hanv-Konveksi/Pesanan-Masuk", request.url)
            );
        }

        return NextResponse.next();
    }

    if (pathname.startsWith("/Admin/Hanv")) {
        if (!isLoggedIn) {
            return NextResponse.redirect(
                new URL("/Admin/Login", request.url)
            );
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/Admin/Login",
        "/Admin/Hanv/:path*",
    ],
};