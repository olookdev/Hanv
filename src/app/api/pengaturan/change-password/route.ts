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

        const { passwordLama, passwordBaru, passwordBaruUlang } = await req.json();

        if (!passwordLama || !passwordBaru || !passwordBaruUlang) {
            return NextResponse.json(
                { success: false, message: "Semua kolom wajib diisi" },
                { status: 400 }
            );
        }

        if (passwordBaru.length < 8) {
            return NextResponse.json(
                { success: false, message: "Password baru minimal 8 karakter" },
                { status: 400 }
            );
        }

        if (passwordBaru !== passwordBaruUlang) {
            return NextResponse.json(
                { success: false, message: "Konfirmasi password baru tidak cocok" },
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

        const valid = await bcrypt.compare(passwordLama, admin.password);

        if (!valid) {
            return NextResponse.json(
                { success: false, message: "Password lama salah" },
                { status: 401 }
            );
        }

        const samePassword = await bcrypt.compare(passwordBaru, admin.password);

        if (samePassword) {
            return NextResponse.json(
                { success: false, message: "Password baru tidak boleh sama dengan password lama" },
                { status: 400 }
            );
        }

        const hashed = await bcrypt.hash(passwordBaru, 10);

        await prisma.admin.update({
            where: { id: adminId },
            data: { password: hashed },
        });

        return NextResponse.json({
            success: true,
            message: "Password berhasil diperbarui",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Terjadi kesalahan" },
            { status: 500 }
        );
    }
}