// types/order.ts

export type SizeKey =
    | "XS"
    | "S"
    | "M"
    | "L"
    | "XL"
    | "2XL"
    | "3XL"
    | "4XL"
    | "5XL";

export interface CustomSize {
    name: string;
    qty: number;
}

export interface SizeGroup {
    sizes: Record<SizeKey, number>;
    custom: CustomSize[];
    ml: number;
}

export interface AdditionalMember {
    id: number;
    ukuran: string;
    nama?: string;
    nomorPunggung?: string;
    jabatan?: string;
}