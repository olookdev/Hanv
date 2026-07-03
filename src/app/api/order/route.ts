import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
    try {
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

        const order = await prisma.order.create({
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
        return Response.json({
            success: true,
            data: order
        });

    } catch (error: any) {
        console.error(error);
        return Response.json(
            { success: false, error: error.message },
            { status: 500 }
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

