"use client";

import { ChevronRight } from "lucide-react";
import Image from 'next/image';

type Props = {
    nama?: string;
    harga?: string;
    image?: string;
};

export default function CardProduk({ nama = "Baju Mantep", harga = "Rp. 50.000", image }: Props) {
    return (
        <div className="flex flex-col items-center justify-center w-full">
            <div className="w-full max-w-70 shadow-sm border-2 border-[#1a1a1a] cursor-pointer group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

                {/* IMAGE */}
                <div className="relative h-56 sm:h-64 md:h-80 w-full bg-gray-300 border-b-2 border-[#1a1a1a] overflow-hidden">
                    {image ? (
                        <Image
                            src={image}
                            alt={nama}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-gray-400" />
                    )}
                </div>

                {/* INFO */}
                <div className="h-20 sm:h-24 md:h-25 w-full bg-[#1a1a1a] flex p-2.5 sm:p-3 items-center gap-2">
                    <div className="flex flex-1 flex-col text-[#fafafa] min-w-0">
                        <p className="text-xs sm:text-sm font-semibold truncate">{nama}</p>
                        <p className="text-xs sm:text-sm text-white/70 mt-0.5">{harga}</p>
                    </div>
                    <div className="shrink-0 rounded-full h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12 transition-transform duration-200 group-hover:scale-110 cursor-pointer bg-[#fafafa] flex items-center justify-center">
                        <ChevronRight size={20} className="sm:hidden" />
                        <ChevronRight size={22} className="hidden sm:block md:hidden" />
                        <ChevronRight size={26} className="hidden md:block" />
                    </div>
                </div>
            </div>
        </div>
    );
}