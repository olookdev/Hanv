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

    /**
     * ======================================================
     * RULE 1
     *
     * IF Form Rendah
     * AND Personal Rendah
     * THEN Tidak Layak
     * ======================================================
     */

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

    /**
     * RULE 2
     *
     * Form Rendah
     * Personal Sedang
     */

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

    /**
     * RULE 3
     *
     * Form Rendah
     * Personal Tinggi
     */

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

    /**
     * RULE 4
     *
     * Form Sedang
     * Personal Rendah
     */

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

    /**
     * RULE 5
     *
     * Form Sedang
     * Personal Sedang
     */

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

    /**
     * RULE 6
     *
     * Form Sedang
     * Personal Tinggi
     */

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

    /**
     * RULE 7
     *
     * Form Tinggi
     * Personal Rendah
     */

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

    /**
     * RULE 8
     *
     * Form Tinggi
     * Personal Sedang
     */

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

    /**
     * RULE 9
     *
     * Form Tinggi
     * Personal Tinggi
     */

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