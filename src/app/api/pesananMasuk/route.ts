import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
    try {
        const orders = await prisma.order.findMany({
            where: {
                status: "PENDING",
            },
            include: {
                items: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return Response.json({
            success: true,
            data: orders,
        });
    } catch (error) {
        return Response.json(
            {
                success: false,
                message: "Gagal mengambil data",
            },
            {
                status: 500,
            }
        );
    }
}