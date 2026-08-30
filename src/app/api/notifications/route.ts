// src/app/api/notifications/route.ts

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        const userId = await getCurrentUserId(req);

        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
            take: 30,
        });

        const unreadCount = await prisma.notification.count({
            where: { userId, isRead: false },
        });

        return NextResponse.json({
            success: true,
            data: notifications,
            unreadCount,
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal mengambil notifikasi" },
            { status: 500 }
        );
    }
}