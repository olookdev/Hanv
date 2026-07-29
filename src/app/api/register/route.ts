import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        if (!username || !password) {
            return NextResponse.json(
                { success: false, message: "Username dan password wajib diisi" },
                { status: 400 }
            );
        }

        const existingAdmin = await prisma.admin.findUnique({ where: { username } });
        if (existingAdmin) {
            return NextResponse.json(
                { success: false, message: "Username sudah digunakan" },
                { status: 409 }
            );
        }

        const existingUser = await prisma.user.findUnique({ where: { username } });
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: "Username sudah digunakan" },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.create({
            data: {
                username,
                password: hashedPassword,
                role: "user",
            },
        });

        return NextResponse.json({ success: true, message: "Registrasi berhasil" });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Terjadi kesalahan saat mendaftar" },
            { status: 500 }
        );
    }
}
