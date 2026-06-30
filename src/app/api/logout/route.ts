import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    const cookieStore = await cookies();

    // Menghapus cookie bernama "token" yang disetel saat login
    cookieStore.delete("token");

    return NextResponse.json({
        success: true,
        message: "Logout berhasil"
    });
}