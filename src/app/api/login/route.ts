import { randomUUID } from "crypto";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        const admin = await (prisma as any).admin.findUnique({
            where: {
                username,
            },
        });

        if (!admin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Username tidak ditemukan",
                },
                { status: 401 }
            );
        }

        const valid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!valid) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Password salah",
                },
                { status: 401 }
            );
        }

        // 1. Generate token
        const token = randomUUID();

        // 2. Buat respons JSON biasa (bukan redirect) agar dibaca frontend
        const response = NextResponse.json({
            success: true,
            message: "Login berhasil",
            token: token // Opsional: dikirim jika frontend butuh simpan di state, tapi cookie sudah otomatis aman
        });

        // 3. Pasang cookie langsung dari server side (Aman dari XSS karena httpOnly)
        response.cookies.set("token", token, {
            httpOnly: true, // Tidak bisa dibaca lewat javascript client
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8, // 8 Jam otomatis hangus
        });

        return response;
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Terjadi kesalahan",
            },
            { status: 500 }
        );
    }
}