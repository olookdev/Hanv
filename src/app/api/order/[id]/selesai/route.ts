import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await prisma.order.update({
            where: {
                id,
            },
            data: {
                status: "FINISHED",
            },
        });

        return Response.json({
            success: true,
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