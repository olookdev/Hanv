import prisma from "@/lib/prisma";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function GET() {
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

        const admin = await prisma.admin.findUnique({
            where: { id: payload.id as string },
            select: { id: true, username: true, createdAt: true },
        });

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Akun tidak ditemukan" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, admin });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Terjadi kesalahan" },
            { status: 500 }
        );
    }
}