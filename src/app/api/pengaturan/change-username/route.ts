import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, message: "Tidak terautentikasi" },
                { status: 401 }
            );
        }

        const { payload } = await jwtVerify(token, secret);
        const adminId = payload.id as string;

        const { passwordSaatIni, usernameBaru } = await req.json();

        if (!passwordSaatIni || !usernameBaru) {
            return NextResponse.json(
                { success: false, message: "Semua kolom wajib diisi" },
                { status: 400 }
            );
        }

        const admin = await prisma.admin.findUnique({
            where: { id: adminId },
        });

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Akun tidak ditemukan" },
                { status: 404 }
            );
        }

        const valid = await bcrypt.compare(passwordSaatIni, admin.password);

        if (!valid) {
            return NextResponse.json(
                { success: false, message: "Password saat ini salah" },
                { status: 401 }
            );
        }

        if (usernameBaru.trim() === admin.username) {
            return NextResponse.json(
                { success: false, message: "Username baru sama dengan username saat ini" },
                { status: 400 }
            );
        }

        const existing = await prisma.admin.findUnique({
            where: { username: usernameBaru.trim() },
        });

        if (existing) {
            return NextResponse.json(
                { success: false, message: "Username sudah digunakan" },
                { status: 409 }
            );
        }

        await prisma.admin.update({
            where: { id: adminId },
            data: { username: usernameBaru.trim() },
        });

        return NextResponse.json({
            success: true,
            message: "Username berhasil diperbarui",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Terjadi kesalahan" },
            { status: 500 }
        );
    }
}