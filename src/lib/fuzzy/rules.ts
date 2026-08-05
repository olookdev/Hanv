// src/lib/fuzzy/rules.ts

import {
    calculateMembership,
    zLayak,
    zPerluRevisi,
    zTidakLayak,
} from "./membership";

import { RuleResult } from "./types";

/**
 * Menjalankan seluruh rule fuzzy
 */
export function evaluateRules(
    formCompleteness: number,
    personalCompleteness: number
): RuleResult[] {

    const form = calculateMembership(formCompleteness);
    const personal = calculateMembership(personalCompleteness);

    const rules: RuleResult[] = [];




    {
        const alpha = Math.min(form.rendah, personal.rendah);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zTidakLayak(alpha),
                status: "TIDAK_LAYAK",
            });
        }
    }

    {
        const alpha = Math.min(form.rendah, personal.sedang);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zTidakLayak(alpha),
                status: "TIDAK_LAYAK",
            });
        }
    }

    {
        const alpha = Math.min(form.rendah, personal.tinggi);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zTidakLayak(alpha),
                status: "TIDAK_LAYAK",
            });
        }
    }

    {
        const alpha = Math.min(form.sedang, personal.rendah);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zPerluRevisi(alpha),
                status: "PERLU_REVISI",
            });
        }
    }

    {
        const alpha = Math.min(form.sedang, personal.sedang);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zPerluRevisi(alpha),
                status: "PERLU_REVISI",
            });
        }
    }

    {
        const alpha = Math.min(form.sedang, personal.tinggi);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zLayak(alpha),
                status: "LAYAK_DIPROSES",
            });
        }
    }

    {
        const alpha = Math.min(form.tinggi, personal.rendah);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zPerluRevisi(alpha),
                status: "PERLU_REVISI",
            });
        }
    }

    {
        const alpha = Math.min(form.tinggi, personal.sedang);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zLayak(alpha),
                status: "LAYAK_DIPROSES",
            });
        }
    }

    {
        const alpha = Math.min(form.tinggi, personal.tinggi);
        if (alpha > 0) {
            rules.push({
                alpha,
                z: zLayak(alpha),
                status: "LAYAK_DIPROSES",
            });
        }
    }

    return rules;
}