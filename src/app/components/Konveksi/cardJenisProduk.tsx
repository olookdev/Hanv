"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
    title: string;
    image: string;
    children?: React.ReactNode;
}

export default function CardJenisProduk({
    title,
    image,
    children,
}: ProductCardProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <div className="w-25 md:w-36 rounded-xl overflow-hidden border-2 border-blue-600 shadow-md bg-[#2F6DBB]">
                <Image
                    src={image}
                    alt={title}
                    width={100}
                    height={100}
                    className="w-full h-20 md:h-24 object-cover"
                />

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    className="w-full flex items-center justify-between px-3 py-2 text-white font-bold text-xs md:text-sm"
                >
                    <span>{title}</span>
                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
            </div>

            {open && (
                <div className="absolute left-full top-0 ml-3 min-w-[180px] rounded-xl border border-blue-600 bg-[#2F6DBB] shadow-xl p-3 z-50">
                    <div className="text-white text-xs md:text-sm space-y-2">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
}