// src/lib/fuzzy/types.ts

/**
 * Input yang diterima evaluator fuzzy
 */
export interface FuzzyInput {
    order: {
        namaPemesan: string;
        namaInstansi?: string | null;
        nomorTelepon: string;
        kategori: string;
        produk: string;
        deadline?: Date | null;
        bahan?: string | null;
        sablonBordir: string;
        kodeWarna?: string | null;
        jenisFont?: string | null;
        kancing?: string | null;
        resleting?: string | null;
        furing?: string | null;
        kantong?: string | null;
        linkDesain?: string | null;
        keterangan?: string | null;
    };

    items: {
        ukuran: string;
        lengan?: string | null;
        qty: number;
    }[];

    personalData: {
        ukuran?: string | null;
        lengan?: string | null;
        fields?: Record<string, string>;
    }[];
}

/**
 * Nilai hasil preprocessing
 */
export interface FuzzyVariable {
    formCompleteness: number;
    personalCompleteness: number;
}

/**
 * Derajat keanggotaan
 */
export interface MembershipValue {
    rendah: number;
    sedang: number;
    tinggi: number;
}

/**
 * Rule fuzzy
 */
export interface RuleResult {
    alpha: number;
    z: number;
    status:
    | "TIDAK_LAYAK"
    | "PERLU_REVISI"
    | "LAYAK_DIPROSES";
}

/**
 * Hasil akhir evaluator
 */
export interface FuzzyResult {
    score: number;

    status:
    | "TIDAK_LAYAK"
    | "PERLU_REVISI"
    | "LAYAK_DIPROSES";

    reasons: string[];

    formCompleteness: number;

    personalCompleteness: number;
}