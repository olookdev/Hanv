"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
    "T-Shirt",
    "PDH",
    "Jacket",
    "Sport",
    "Jas",
    "Vest",
    "Merchs"
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-full lg:w-64 bg-[#2B6EBC] rounded-xl shadow-lg p-4 md:px-5 md:pb-2 md:pt-4">

            <h2 className="font-bold text-lg md:text-xl mb-3 md:mb-5 text-[#fafafa] border-b-2 border-[#fafafa] pb-2 text-center lg:text-left">
                Kategori
            </h2>

            <div className="grid grid-cols-3 gap-2 lg:block lg:space-y-1">
                {categories.map((item) => (
                    <Link
                        key={item}
                        href={`/Hanv-Konveksi/Katalog/${item}`}
                        className="block"
                    >
                        <div
                            className={`px-3 py-2.5 md:px-4 md:py-3 rounded-lg md:mb-2 cursor-pointer transition text-center lg:text-left text-sm md:text-base
                            ${pathname === `/Hanv-Konveksi/Katalog/${item}`
                                    ? "bg-[#E96209] text-white font-bold"
                                    : "hover:bg-[#E96209] font-bold text-[#fafafa]"
                                }`}
                        >
                            {item.toUpperCase()}
                        </div>
                    </Link>
                ))}
            </div>
        </aside>
    );
}