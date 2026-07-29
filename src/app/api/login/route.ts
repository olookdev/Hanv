
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(req: Request) {
    try {
        const { username, password, role } = await req.json();

        const loginRole = role === "admin" ? "admin" : "user";

        if (loginRole === "admin") {
            const admin = await prisma.admin.findUnique({
                where: { username },
            });

            if (!admin) {
                return NextResponse.json(
                    { success: false, message: "Username admin tidak ditemukan" },
                    { status: 401 }
                );
            }

            const valid = await bcrypt.compare(password, admin.password);
            if (!valid) {
                return NextResponse.json(
                    { success: false, message: "Password admin salah" },
                    { status: 401 }
                );
            }

            const token = await new SignJWT({
                id: admin.id,
                username: admin.username,
                role: "admin",
            })
                .setProtectedHeader({ alg: "HS256" })
                .setIssuedAt()
                .setExpirationTime("8h")
                .sign(secret);

            const response = NextResponse.json({ success: true, message: "Login admin berhasil", role: "admin" });
            response.cookies.set("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 8,
            });
            response.cookies.set("auth_status", "logged-in", {
                httpOnly: false,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 8,
            });

            return response;
        }

        const user = await prisma.user.findUnique({ where: { username } });
        if (!user) {
            return NextResponse.json(
                { success: false, message: "Username user tidak ditemukan" },
                { status: 401 }
            );
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return NextResponse.json(
                { success: false, message: "Password user salah" },
                { status: 401 }
            );
        }

        const token = await new SignJWT({
            id: user.id,
            username: user.username,
            role: user.role,
        })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("8h")
            .sign(secret);

        const response = NextResponse.json({ success: true, message: "Login user berhasil", role: user.role });
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8,
        });
        response.cookies.set("auth_status", "logged-in", {
            httpOnly: false,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8,
        });

        return response;
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Terjadi kesalahan" },
            { status: 500 }
        );
    }
}