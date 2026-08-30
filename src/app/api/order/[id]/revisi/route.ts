// src/app/api/order/[id]/revisi/route.ts

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createOrderNotification } from "@/lib/notifications";

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params; // <-- diubah, wajib di-await

        const body = await req.json().catch(() => ({}));
        const catatan: string | undefined = body?.catatan;

        const order = await prisma.order.update({
            where: { id },
            data: { status: "REVISI" },
        });

        if (order.userId) {
            await createOrderNotification({
                userId: order.userId,
                orderId: order.id,
                type: "ORDER_REVISI",
                namaPemesan: order.namaPemesan,
                catatan,
            });
        }

        return NextResponse.json({ success: true, data: order });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal merevisi pesanan" },
            { status: 500 }
        );
    }
}