// src/app/api/notifications/[id]/read/route.ts

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";

export async function PATCH(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const userId = await getCurrentUserId(req);
        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        // pastikan notifikasi ini memang milik user yang login
        const notif = await prisma.notification.updateMany({
            where: { id: params.id, userId },
            data: { isRead: true },
        });

        return NextResponse.json({ success: true, updated: notif.count });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal memperbarui notifikasi" },
            { status: 500 }
        );
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await getCurrentUserId(req);
        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await params;

        // deleteMany dipakai (bukan delete) supaya otomatis memastikan
        // notifikasi ini memang milik user yang login — tidak bisa hapus punya orang lain
        const result = await prisma.notification.deleteMany({
            where: { id, userId },
        });

        if (result.count === 0) {
            return NextResponse.json(
                { success: false, message: "Notifikasi tidak ditemukan" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal menghapus notifikasi" },
            { status: 500 }
        );
    }
}