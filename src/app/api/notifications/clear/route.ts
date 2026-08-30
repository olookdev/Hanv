// src/app/api/notifications/clear/route.ts

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";

export async function DELETE(req: NextRequest) {
    try {
        const userId = await getCurrentUserId(req);
        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await prisma.notification.deleteMany({
            where: { userId },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal menghapus semua notifikasi" },
            { status: 500 }
        );
    }
}