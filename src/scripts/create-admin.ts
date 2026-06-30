import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash("admin123", 10);

    await (prisma as any).admin.create({
        data: {
            username: "admin123",
            password,
        },
    });

    console.log("Admin berhasil dibuat");
}

main();