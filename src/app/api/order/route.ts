import prisma from "@/lib/prisma";
import { evaluateOrder } from "@/lib/fuzzy/evaluator";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

async function requireUserAuth() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(token, secret);
        if (payload.role !== "user") {
            return null;
        }

        return payload as { id: string; username: string; role: string };
    } catch {
        return null;
    }
}

export async function POST(req: Request) {
    try {
        const user = await requireUserAuth();

        if (!user) {
            return Response.json(
                {
                    success: false,
                    message: "Silakan login sebagai user terlebih dahulu sebelum memesan.",
                },
                { status: 401 }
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

        // ==========================
        // Simpan Order
        // ==========================
        const order = await prisma.order.create({
            data: {
                userId: user.id,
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

                items: {
                    create: items ?? [],
                },

                personalData: {
                    create: personalData ?? [],
                },
            },

            include: {
                items: true,
                personalData: true,
            },
        });

        // ==========================
        // Jalankan Fuzzy
        // ==========================
        // ensure personalData.fields is a Record<string, string> to satisfy evaluator types
        const normalizedPersonalData = order.personalData.map((pd: any) => ({
            ...pd,
            fields: (pd.fields ?? {}) as Record<string, string>,
        }));

        const fuzzy = evaluateOrder({
            order,
            items: order.items,
            personalData: normalizedPersonalData,
        });

        // ==========================
        // Simpan hasil fuzzy
        // ==========================
        await prisma.order.update({
            where: {
                id: order.id,
            },
            data: {
                fuzzyScore: fuzzy.score,
                fuzzyStatus: fuzzy.status,
                fuzzyReason: fuzzy.reasons,
                formCompleteness: fuzzy.formCompleteness,
                personalCompleteness: fuzzy.personalCompleteness,
                evaluatedAt: new Date(),
            },
        });

        // ==========================
        // Ambil ulang order yang sudah diupdate
        // ==========================
        const updatedOrder = await prisma.order.findUnique({
            where: {
                id: order.id,
            },
            include: {
                items: true,
                personalData: true,
            },
        });

        return Response.json({
            success: true,
            data: updatedOrder,
        });

    } catch (error: any) {
        console.error(error);

        return Response.json(
            {
                success: false,
                error: error.message,
            },
            {
                status: 500,
            }
        );
    }
}

export async function GET() {
    try {

        const orders = await prisma.order.findMany({
            where: {
                status: "PENDING",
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

    } catch (error: any) {

        console.error(error);

        return Response.json(
            {
                success: false,
                error: error.message,
            },
            {
                status: 500,
            }
        );
    }
}