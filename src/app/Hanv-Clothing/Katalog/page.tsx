"use client";

import React, { useState } from "react";
import NavbaClothing from "@/app/components/Clothing/navbarClothing";
import FooterClothing from "@/app/components/Clothing/footerClothing";
import CardProduk from "@/app/components/Clothing/cardProduk";
import { motion } from "framer-motion"
import { Search, ChevronDown, SlidersHorizontal } from "lucide-react";

export default function Katalog() {

    const produk = [
        {
            id: 1,
        },
        {
            id: 2,
        },
        {
            id: 3,
        },
        {
            id: 4,
        },
        {
            id: 5,
        },
        {
            id: 6,
        },
        {
            id: 7,
        },
        {
            id: 8,
        },
    ];
    return (
        <main className="bg-[#fafafa]">
            <NavbaClothing />
            <div className="md:min-h-screen px-70">
                <div className="mt-25 flex flex-col sm:flex-row justify-between items-center gap-4 w-full">
                    {/* Kolom Search */}
                    <div className="relative w-full sm:w-80 group">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 group-focus-within:text-[#1a1a1a] transition-colors duration-200">
                            <Search size={18} />
                        </span>
                        <input
                            type="text"
                            placeholder="Cari produk apparel..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#1a1a1a] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all duration-200 shadow-sm"
                        />
                    </div>

                    {/* Tombol Filter */}
                    <button className="flex items-center justify-between w-full sm:w-40 px-4 py-2.5 bg-white rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all duration-200 shadow-sm cursor-pointer">
                        <div className="flex items-center gap-2">
                            <SlidersHorizontal size={16} className="text-gray-400" />
                            <span>Filter</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-400 transition-transform duration-200 group-hover:translate-y-0.5" />
                    </button>
                </div>

                <div className="grid grid-cols-4 gap-10 py-10">
                    {produk.map((produk) => (
                        <div
                            key={produk.id}

                        >
                            <CardProduk

                            />
                        </div>
                    ))}
                </div>
            </div>
            <FooterClothing />
        </main>
    )
}