// src/app/api/order/[id]/approve/route.ts

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createOrderNotification } from "@/lib/notifications";

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const order = await prisma.order.update({
            where: { id },
            data: { status: "APPROVED" },
        });

        if (order.userId) {
            await createOrderNotification({
                userId: order.userId,
                orderId: order.id,
                type: "ORDER_APPROVED",
                namaPemesan: order.namaPemesan,
            });
        }

        return NextResponse.json({ success: true, data: order });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Gagal menerima pesanan" },
            { status: 500 }
        );
    }
}