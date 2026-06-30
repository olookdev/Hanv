"use client";

import React, { useState } from "react";
import NavbaClothing from "@/app/components/Clothing/navbarClothing";
import FooterClothing from "@/app/components/Clothing/footerClothing";
import { motion } from "framer-motion"

export default function Beranda() {
    return (
        <main className="bg-[#fafafa]">
            <NavbaClothing />
            <div className="flex border-b-4 border-[#1a1a1a]">
                <div className="h-150 flex-1 flex justify-center items-center border-r-2 border-[#1a1a1a]">
                    <h1 className="text-4xl font-semibold p-5 leading-snug"><span className=" font-bold text-5xl">KAMI HADIR</span> DENGAN KESEDERHANAAN DALAM GAYA, MAKSIMAL DALAM KENYAMANAN DI <span className="text-[#fafafa] bg-[#1a1a1a] px-1 text-5xl font-bold">HANV CLOTHING</span></h1>
                </div>
                <div className="h-150 flex-1 border-l-2 border-[#1a1a1a] bg-gray-600"></div>
            </div>
            <div className="flex space-x-10 justify-center items-center px-70 py-10 h-full border-b-4 border-[#1a1a1a]">
                <div className="h-full flex justify-center">
                    <div className=" bg-gray-700 w-145 h-70"></div>

                </div>
                <div className=" grid grid-cols-2 gap-5 h-full ">
                    <div className=" bg-gray-700 w-70 h-22"></div>
                    <div className=" bg-gray-700 w-70 h-22"></div>
                    <div className=" bg-gray-700 w-70 h-22"></div>
                    <div className=" bg-gray-700 w-70 h-22"></div>

                </div>
            </div>
            <div className="h-150 border-b-4 border-[#1a1a1a]">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="text-2xl md:text-5xl font-bold my-5 justify-center flex"
                >
                    PRODUK TERBARU
                </motion.h1>
            </div>
            <div className="h-full px-70 border-b-4 border-[#1a1a1a]">

                <div className="flex space-x-10 justify-center items-center bg-[#1a1a1a] py-20 px-50 w-full h-full">
                    <div className="h-full flex justify-center">
                        <div className=" bg-gray-200 w-100 h-70"></div>

                    </div>
                    <div className=" flex flex-col ">
                        <h1 className="text-[#fafafa] text-5xl font-bold">NANTIKAN KAMI</h1>
                        <br />
                        <p className="text-2xl text-[#fafafa]">Kami akan menghadirkan produk baru dan diskon terbaik</p>

                    </div>

                </div>

            </div>
            <div className="h-full py-10 justify-center flex flex-col px-70 ">
                <h1 className="text-2xl md:text-4xl font-bold mb-5 text-center">
                    Tumbuh dan Melangkah Bersama Kami.
                </h1>
                <p className="text-xl md:text-2xl align-middle font-medium mb-5 text-center">
                    Setiap potong pakaian yang kamu pilih bukan sekadar kain dan benang, melainkan bentuk dukungan nyata bagi industri lokal untuk terus berkarya. Terima kasih telah menjadi bagian dari perjalanan kami dalam menghadirkan kenyamanan dan gaya yang timeless di setiap harimu.
                </p>


            </div>
            <FooterClothing />
        </main>
    )
}