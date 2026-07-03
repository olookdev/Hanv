import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { SignJWT } from "jose";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        const admin = await prisma.admin.findUnique({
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

        const valid = await bcrypt.compare(password, admin.password);

        if (!valid) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Password salah",
                },
                { status: 401 }
            );
        }

        // Generate JWT menggunakan jose
        const token = await new SignJWT({
            id: admin.id,
            username: admin.username,
            role: "admin",
        })
            .setProtectedHeader({
                alg: "HS256",
            })
            .setIssuedAt()
            .setExpirationTime("8h")
            .sign(secret);

        const response = NextResponse.json({
            success: true,
            message: "Login berhasil",
        });

        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 8,
        });

        return response;
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Terjadi kesalahan",
            },
            { status: 500 }
        );
    }
}