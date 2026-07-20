"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shirt, Layers, ShoppingBag, Zap, User, Waves, Package } from "lucide-react";

const categories = [
    { name: "T-Shirt" },
    { name: "PDH" },
    { name: "Jacket" },
    { name: "Sport" },
    { name: "Jas" },
    { name: "Vest" },
    { name: "Merchs" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-full relative overflow-hidden lg:w-64 bg-linear-to-b from-[#2B6EBC] to-[#377ccc] rounded-2xl shadow-lg p-4 md:px-5 md:pb-4 md:pt-5">

            <h2 className="font-bold text-base md:text-lg mb-3 md:mb-5 text-white border-b border-white/80 pb-3 text-center lg:text-left tracking-wide uppercase">
                Kategori
            </h2>


            <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-1.5">

                {categories.map(({ name }) => {
                    const isActive = pathname === `/Hanv-Konveksi/Katalog/${name}`;

                    return (
                        <Link
                            key={name}
                            href={`/Hanv-Konveksi/Katalog/${name}`}
                            className="block"
                        >
                            <div
                                className={`flex flex-col lg:flex-row items-center gap-1.5 lg:gap-3 px-2 py-3 lg:px-4 lg:py-2.5 rounded-xl cursor-pointer transition-all duration-200 text-center lg:text-left text-[11px] md:text-sm font-semibold
                                ${isActive
                                        ? "bg-[#E96209] text-white shadow-md"
                                        : "text-white/90 hover:bg-white/5 hover:text-white"
                                    }`}
                            >

                                <span className="truncate">{name.toUpperCase()}</span>

                            </div>
                        </Link>
                    );
                })}
            </div>

        </aside>
    );
}