"use client";

import React, { useState } from "react";
import NavbaClothing from "@/app/components/Clothing/navbarClothing";
import FooterClothing from "@/app/components/Clothing/footerClothing";
import CardProduk from "@/app/components/Clothing/cardProduk";
import { motion } from "framer-motion"
import { Search, ChevronDown, SlidersHorizontal, PackageSearch } from "lucide-react";

export default function Katalog() {

    const produk = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
        { id: 6 },
        { id: 7 },
        { id: 8 },
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.08 },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <main className="bg-[#fafafa] min-h-screen">
            <NavbaClothing />
            <div className="md:min-h-screen px-5 md:px-16 lg:px-24 xl:px-40 pb-16">

                {/* HEADER */}
                <div className="pt-24 md:pt-28 pb-2">
                    <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
                        Katalog Produk
                    </h1>
                    <p className="text-sm md:text-base text-gray-500 mt-1">
                        Temukan koleksi apparel terbaik dari HANV Clothing
                    </p>
                </div>

                {/* SEARCH & FILTER */}
                <div className="mt-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 w-full">

                    <div className="relative w-full sm:w-80 group">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 group-focus-within:text-[#1a1a1a] transition-colors duration-200">
                            <Search size={18} />
                        </span>
                        <input
                            type="text"
                            placeholder="Cari produk apparel..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-[#1a1a1a] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] transition-all duration-200"
                        />
                    </div>

                    <button className="group flex items-center justify-between w-full sm:w-40 px-4 py-2.5 bg-[#1a1a1a] text-sm font-medium text-[#fafafa] hover:bg-[#333333] focus:outline-none transition-all duration-200 cursor-pointer">
                        <div className="flex items-center gap-2">
                            <SlidersHorizontal size={16} />
                            <span>Filter</span>
                        </div>
                        <ChevronDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
                    </button>
                </div>

                {/* GRID PRODUK */}
                {produk.length > 0 ? (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 py-8 md:py-10"
                    >
                        {produk.map((item) => (
                            <motion.div key={item.id} variants={cardVariants}>
                                <CardProduk />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-20">
                        <PackageSearch className="w-10 h-10 text-gray-300 mb-3" strokeWidth={1.5} />
                        <p className="text-sm text-gray-500">Produk tidak ditemukan.</p>
                    </div>
                )}
            </div>
            <FooterClothing />
        </main>
    )
}