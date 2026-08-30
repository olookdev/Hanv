
import prisma from "@/lib/prisma";
import { NotificationType } from "@prisma/client";

type CreateOrderNotificationParams = {
    userId: string;
    orderId: string;
    type: NotificationType;
    namaPemesan?: string;
    catatan?: string;
};

const NOTIFICATION_CONTENT: Record<
    NotificationType,
    {
        title: string;
        message: (namaPemesan: string, catatan?: string) => string;
    }
> = {
    ORDER_APPROVED: {
        title: "Pesanan Diterima",
        message: (nama) =>
            `Pesanan atas nama ${nama} telah diterima dan akan segera diproses.`,
    },

    ORDER_REVISI: {
        title: "Pesanan Perlu Revisi",
        message: (nama, catatan) =>
            `Pesanan atas nama ${nama} perlu direvisi.${catatan
                ? ` Catatan admin: ${catatan}`
                : " Silakan periksa detail pesanan Anda."
            }`,
    },

    ORDER_DITOLAK: {
        title: "Pesanan Ditolak",
        message: (nama, catatan) =>
            `Mohon maaf, pesanan atas nama ${nama} tidak dapat diproses.${catatan ? ` Alasan: ${catatan}` : ""
            }`,
    },

    INFO: {
        title: "Informasi",
        message: (nama) =>
            `Ada pembaruan pada pesanan atas nama ${nama}.`,
    },
};

export async function createOrderNotification({
    userId,
    orderId,
    type,
    namaPemesan = "Anda",
    catatan,
}: CreateOrderNotificationParams) {

    if (!userId) return null;

    const content = NOTIFICATION_CONTENT[type];

    return prisma.notification.create({
        data: {
            userId,
            orderId,
            type,
            title: content.title,
            message: content.message(namaPemesan, catatan),
        },
    });
}