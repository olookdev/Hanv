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
                status: "APPROVED",
            },
        });

        return Response.json({
            success: true,
            message: "Pesanan berhasil di-approve",
        });
    } catch (error) {
        console.error(error);

        return Response.json(
            {
                success: false,
                message: "Gagal approve pesanan",
            },
            {
                status: 500,
            }
        );
    }
}