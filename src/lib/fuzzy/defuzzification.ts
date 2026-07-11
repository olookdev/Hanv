// src/lib/fuzzy/defuzzification.ts

import { RuleResult } from "./types";

/**
 * Menghitung nilai crisp menggunakan
 * metode Defuzzifikasi Tsukamoto
 */
export function defuzzification(rules: RuleResult[]) {
    if (rules.length === 0) {
        return {
            score: 0,
            status: "TIDAK_LAYAK" as const,
        };
    }

    let totalAlphaZ = 0;
    let totalAlpha = 0;

    for (const rule of rules) {
        totalAlphaZ += rule.alpha * rule.z;
        totalAlpha += rule.alpha;
    }

    const score =
        totalAlpha === 0 ? 0 : totalAlphaZ / totalAlpha;

    let status:
        | "TIDAK_LAYAK"
        | "PERLU_REVISI"
        | "LAYAK_DIPROSES";

    /**
     * Penentuan status akhir
     */

    if (score < 60) {
        status = "TIDAK_LAYAK";
    } else if (score < 75) {
        status = "PERLU_REVISI";
    } else {
        status = "LAYAK_DIPROSES";
    }

    return {
        score: Number(score.toFixed(2)),
        status,
    };
}