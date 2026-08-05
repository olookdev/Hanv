// src/lib/fuzzy/evaluator.ts

import { defuzzification } from "./defuzzification";
import { evaluateRules } from "./rules";
import { FuzzyInput, FuzzyResult } from "./types";

/**
 * Menghitung persentase kelengkapan form utama
 */
function calculateFormCompleteness(
    input: FuzzyInput,
    reasons: string[]
): number {
    let total = 0;
    let filled = 0;

    const check = (value: any, label: string, required: boolean = true
    ) => {
        if (!required) return;
        total++;
        if (value !== null && value !== undefined && String(value).trim() !== "") {
            filled++;
        } else {
            reasons.push(`${label} belum diisi`);
        }
    };

    check(input.order.namaPemesan, "Nama pemesan");
    check(input.order.namaInstansi, "Nama instansi");
    check(input.order.nomorTelepon, "Nomor telepon");
    check(input.order.sablonBordir, "Jenis sablon / bordir");
    check(input.order.kodeWarna, "Kode warna");
    check(input.order.jenisFont, "Jenis font");
    check(input.order.linkDesain, "Link desain");
    check(input.order.keterangan, "Keterangan");
    check(input.order.kategori, "Kategori");
    check(input.order.produk, "Produk");

    return total === 0 ? 100 : (filled / total) * 100;
}

// -----------------------------------------------------------------------------------

function calculatePersonalCompleteness(
    input: FuzzyInput,
    reasons: string[]
): number {
    if (input.personalData.length === 0) {
        return 100;
    }
    let total = 0;
    let filled = 0;

    input.personalData.forEach((item, index) => {

        const fields = item.fields ?? {};

        Object.entries(fields).forEach(([key, value]) => {
            total++;
            if (String(value ?? "").trim() !== "") {
                filled++;
            } else {
                reasons.push(`Baris ${index + 1} kolom "${key}" masih kosong`);
            }
        });
    });

    return total === 0 ? 100 : (filled / total) * 100;
}

/**
 * Evaluasi fuzzy
 */
export function evaluateOrder(
    input: FuzzyInput
): FuzzyResult {

    const reasons: string[] = [];

    const formCompleteness =
        calculateFormCompleteness(
            input,
            reasons
        );

    const personalCompleteness =
        calculatePersonalCompleteness(
            input,
            reasons
        );

    const rules =
        evaluateRules(
            formCompleteness,
            personalCompleteness
        );

    const result =
        defuzzification(rules);

    /**
     * Jika semua lengkap
     */

    if (reasons.length === 0) {

        reasons.push(
            "Semua data telah diisi dengan lengkap."
        );

    }

    return {

        score: result.score,

        status: result.status,

        reasons,

        formCompleteness: Number(
            formCompleteness.toFixed(2)
        ),

        personalCompleteness: Number(
            personalCompleteness.toFixed(2)
        ),

    };

}