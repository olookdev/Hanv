// src/lib/auth.ts

import { jwtVerify } from "jose";
import { NextRequest } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

type TokenPayload = {
    id: string;
    username: string;
    role: string;
};


export async function getCurrentUser(
    req: NextRequest
): Promise<TokenPayload | null> {
    try {
        const token = req.cookies.get("token")?.value;
        if (!token) return null;

        const { payload } = await jwtVerify(token, secret);

        return payload as unknown as TokenPayload;
    } catch (error) {
        // token invalid, expired, atau signature tidak cocok
        return null;
    }
}


export async function getCurrentUserId(
    req: NextRequest
): Promise<string | null> {
    const user = await getCurrentUser(req);
    return user?.id ?? null;
}