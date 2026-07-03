import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
    try {
        const orders = await prisma.order.findMany({
            where: {
                status: "APPROVED",
            },
            include: {
                items: true,
                personalData: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return Response.json({
            success: true,
            data: orders,
        });
    } catch {
        return Response.json(
            {
                success: false,
            },
            {
                status: 500,
            }
        );
    }
}

