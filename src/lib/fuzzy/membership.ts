// src/lib/fuzzy/membership.ts

import { MembershipValue } from "./types";

/**
 * Membership function
 * Domain : 0 - 100
 *
 * Rendah
 * Sedang
 * Tinggi
 *
 *           Tinggi
 *              /--------
 *             /
 *            /
 *
 *     Sedang
 *       /\
 *      /  \
 *     /    \
 *
 * Rendah
 * -------\
 *         \
 *          \
 */

export function calculateMembership(value: number): MembershipValue {
    return {
        rendah: rendah(value),
        sedang: sedang(value),
        tinggi: tinggi(value),
    };
}



export function rendah(x: number): number {
    if (x <= 40) return 1;

    if (x >= 70) return 0;

    return (70 - x) / (70 - 40);
}

export function sedang(x: number): number {
    if (x <= 40) return 0;

    if (x >= 90) return 0;

    if (x === 65) return 1;

    if (x > 40 && x < 65) {
        return (x - 40) / (65 - 40);
    }

    return (90 - x) / (90 - 65);
}

export function tinggi(x: number): number {
    if (x <= 70) return 0;

    if (x >= 100) return 1;

    return (x - 70) / (100 - 70);
}

/* ===========================================================
   OUTPUT TSUKAMOTO
=========================================================== */

/**
 * Output Tidak Layak
 *
 * monoton turun
 */

export function zTidakLayak(alpha: number): number {
    return 60 - alpha * 30;
}

export function zPerluRevisi(alpha: number): number {
    return 50 + alpha * 25;
}

export function zLayak(alpha: number): number {
    return 75 + alpha * 25;
}