import prisma from "@/lib/prisma";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const order = await prisma.order.update({
            where: { id },
            data: { status: "REVISI" },
        });

        return Response.json({ success: true, data: order });
    } catch (error: any) {
        console.error(error);
        return Response.json(
            { success: false, message: "Gagal mengubah status ke revisi" },
            { status: 500 }
        );
    }
}