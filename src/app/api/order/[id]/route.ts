import prisma from "@/lib/prisma";
import { evaluateOrder } from "@/lib/fuzzy/evaluator";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

async function requireUserAuth() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, secret);
        if (payload.role !== "user") return null;
        return payload as { id: string; username: string; role: string };
    } catch {
        return null;
    }
}


export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await prisma.order.delete({
            where: {
                id,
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

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    const order = await prisma.order.findUnique({
        where: {
            id,
        },
        include: {
            items: true,
            personalData: true,
        },
    });

    return Response.json({
        success: true,
        data: order,
    });
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireUserAuth();
        if (!user) {
            return Response.json(
                { success: false, message: "Silakan login terlebih dahulu." },
                { status: 401 }
            );
        }

        const { id } = await params;

        const existingOrder = await prisma.order.findUnique({ where: { id } });

        if (!existingOrder) {
            return Response.json(
                { success: false, message: "Pesanan tidak ditemukan." },
                { status: 404 }
            );
        }

        if (existingOrder.userId !== user.id) {
            return Response.json(
                { success: false, message: "Anda tidak memiliki akses ke pesanan ini." },
                { status: 403 }
            );
        }

        if (existingOrder.status !== "REVISI") {
            return Response.json(
                { success: false, message: "Pesanan ini tidak dapat diedit." },
                { status: 400 }
            );
        }

        const body = await req.json();
        const {
            namaPemesan,
            namaInstansi,
            nomorTelepon,
            sablonBordir,
            kodeWarna,
            jenisFont,
            kancing,
            resleting,
            furing,
            kantong,
            linkDesain,
            keterangan,
            kategori,
            produk,
            qtyMerch,
            items,
            personalData,
        } = body;

        // Hapus items & personalData lama, akan dibuat ulang sesuai data revisi
        await prisma.orderItem.deleteMany({ where: { orderId: id } });
        await prisma.personalData.deleteMany({ where: { orderId: id } });

        const updatedOrder = await prisma.order.update({
            where: { id },
            data: {
                namaPemesan,
                namaInstansi,
                nomorTelepon,
                sablonBordir,
                kodeWarna,
                jenisFont,
                kancing,
                resleting,
                furing,
                kantong,
                linkDesain,
                keterangan,
                kategori,
                produk,
                qtyMerch,
                status: "PENDING",
                items: { create: items ?? [] },
                personalData: { create: personalData ?? [] },
            },
            include: { items: true, personalData: true },
        });

        const normalizedPersonalData = updatedOrder.personalData.map((pd: any) => ({
            ...pd,
            fields: (pd.fields ?? {}) as Record<string, string>,
        }));

        const fuzzy = evaluateOrder({
            order: updatedOrder,
            items: updatedOrder.items,
            personalData: normalizedPersonalData,
        });

        const finalOrder = await prisma.order.update({
            where: { id },
            data: {
                fuzzyScore: fuzzy.score,
                fuzzyStatus: fuzzy.status,
                fuzzyReason: fuzzy.reasons,
                formCompleteness: fuzzy.formCompleteness,
                personalCompleteness: fuzzy.personalCompleteness,
                evaluatedAt: new Date(),
            },
            include: { items: true, personalData: true },
        });

        return Response.json({ success: true, data: finalOrder });
    } catch (error: any) {
        console.error(error);
        return Response.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}