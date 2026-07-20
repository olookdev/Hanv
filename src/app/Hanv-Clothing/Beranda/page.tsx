"use client";

import React from "react";
import NavbaClothing from "@/app/components/Clothing/navbarClothing";
import FooterClothing from "@/app/components/Clothing/footerClothing";
import { motion } from "framer-motion";
import { Tag, ShieldCheck, Sparkles, Truck } from "lucide-react";

export default function Beranda() {

    const keunggulan = [
        { icon: Tag, title: "Harga Terjangkau" },
        { icon: ShieldCheck, title: "Kualitas Terbaik" },
        { icon: Sparkles, title: "Desain Eksklusif" },
        { icon: Truck, title: "Pengiriman Cepat" },
    ];

    const produkTerbaru = [1, 2, 3, 4];

    const atas = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
    };

    const containerVariants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.15 },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7 },
        },
    };

    return (
        <main className="bg-[#fafafa] overflow-x-hidden">
            <NavbaClothing />

            {/* ================= HERO ================= */}
            <div className="flex flex-col md:flex-row border-b-4 border-[#1a1a1a]">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="min-h-[60vh] md:h-150 flex-1 flex justify-center items-center border-b-4 md:border-b-0 md:border-r-2 border-[#1a1a1a] px-5 py-10 md:py-0"
                >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug max-w-xl">
                        <span className="font-bold text-3xl sm:text-4xl md:text-5xl block mb-1">
                            KAMI HADIR
                        </span>
                        DENGAN KESEDERHANAAN DALAM GAYA, MAKSIMAL DALAM KENYAMANAN DI{" "}
                        <span className="text-[#fafafa] bg-[#1a1a1a] px-1.5 py-0.5 text-3xl sm:text-4xl md:text-5xl font-bold inline-block mt-1">
                            HANV CLOTHING
                        </span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-64 sm:h-80 md:h-150 flex-1 border-l-2 border-[#1a1a1a] bg-gray-600"
                >
                    {/* Foto produk / model — placeholder */}
                </motion.div>
            </div>

            {/* ================= KEUNGGULAN ================= */}
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 justify-center items-center px-5 md:px-16 lg:px-24 xl:px-40 py-10 md:py-16 border-b-4 border-[#1a1a1a]">

                <motion.div
                    {...atas}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-auto flex justify-center"
                >
                    <div className="bg-gray-700 w-full max-w-md lg:w-145 h-56 sm:h-64 md:h-70" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-2 gap-3 sm:gap-5 w-full lg:w-auto"
                >
                    {keunggulan.map(({ icon: Icon, title }) => (
                        <motion.div
                            key={title}
                            variants={cardVariants}
                            className="flex flex-col items-center justify-center gap-2 text-center bg-[#1a1a1a] w-full sm:w-56 lg:w-70 h-24 sm:h-24 md:h-22 px-3 py-2"
                        >
                            <Icon className="w-5 h-5 md:w-6 md:h-6 text-[#fafafa]" strokeWidth={2} />
                            <p className="text-[#fafafa] text-xs sm:text-sm font-semibold leading-tight">
                                {title}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* ================= PRODUK TERBARU: JUDUL ================= */}
            <div className="border-b-4 border-[#1a1a1a] px-5 py-10 md:py-14">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="text-2xl md:text-5xl font-bold justify-center flex mb-8 md:mb-14 tracking-tight"
                >
                    PRODUK TERBARU
                </motion.h1>

                {/* GRID PRODUK */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 max-w-6xl mx-auto"
                >
                    {produkTerbaru.map((item) => (
                        <motion.div
                            key={item}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                            className="flex flex-col border-2 border-[#1a1a1a] transition-all duration-300 hover:shadow-xl"
                        >
                            <div className="bg-gray-300 h-40 sm:h-52 md:h-60 w-full" />
                            <div className="p-2.5 sm:p-3 border-t-2 border-[#1a1a1a] bg-[#fafafa]">
                                <p className="text-xs sm:text-sm font-bold truncate">
                                    Nama Produk
                                </p>
                                <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
                                    Rp 000.000
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* ================= NANTIKAN KAMI ================= */}
            <div className="border-b-4 border-[#1a1a1a] px-5 md:px-16 lg:px-24 xl:px-40 py-10 md:py-0">
                <motion.div
                    {...atas}
                    transition={{ duration: 0.9 }}
                    className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center items-center bg-[#1a1a1a] py-10 md:py-20 px-6 sm:px-10 md:px-20 w-full"
                >
                    <div className="flex justify-center shrink-0">
                        <div className="bg-gray-200 w-full max-w-xs sm:max-w-sm md:w-100 h-56 sm:h-64 md:h-70" />
                    </div>

                    <div className="flex flex-col text-center md:text-left">
                        <h1 className="text-[#fafafa] text-3xl sm:text-4xl md:text-5xl font-bold">
                            NANTIKAN KAMI
                        </h1>
                        <p className="text-base sm:text-lg md:text-2xl text-[#fafafa]/80 mt-4">
                            Kami akan menghadirkan produk baru dan diskon terbaik
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* ================= PENUTUP ================= */}
            <motion.div
                {...atas}
                transition={{ duration: 0.9 }}
                className="py-12 md:py-16 flex flex-col px-5 md:px-16 lg:px-24 xl:px-40"
            >
                <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 md:mb-5 text-center">
                    Tumbuh dan Melangkah Bersama Kami.
                </h1>
                <p className="text-sm sm:text-lg md:text-2xl font-medium mb-5 text-center max-w-3xl mx-auto leading-relaxed">
                    Setiap potong pakaian yang kamu pilih bukan sekadar kain dan benang, melainkan bentuk dukungan nyata bagi industri lokal untuk terus berkarya. Terima kasih telah menjadi bagian dari perjalanan kami dalam menghadirkan kenyamanan dan gaya yang timeless di setiap harimu.
                </p>
            </motion.div>

            <FooterClothing />
        </main>
    );
}