"use client";

import React, { use } from "react";
import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import FooterKonveksi from "@/app/components/Konveksi/footerKonveksi";
import Sidebar from "../components/sidebar";
import ProductCard from "../components/card";
import { productData } from "../data";
import Banner from "../components/banner";
import { motion } from "framer-motion";
import CardMerchs from "../components/cardMerchs";
import WhatsappButton from "@/app/components/Konveksi/whatsappButton";

export default function Page({
    params,
}: {
    params: Promise<{ kategori: string }>;
}) {
    const { kategori } = use(params);
    const data = productData[kategori as keyof typeof productData];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.5,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 35 },
        visible: { opacity: 1, y: 0, transition: { duration: 1.0 } },
    };

    return (
        <>
            <NavbarKonveksi />

            {/* overflow-x-hidden DIHAPUS dari sini */}
            <main className="bg-[#fafafa] min-h-screen pt-18">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 lg:gap-8 px-4 lg:px-6 relative">

                    {/* OUTER — breakpoint disamakan jadi lg: */}
                    <div className="w-full lg:w-64">
                        <div className="lg:sticky lg:top-18 lg:mb-4">
                            <Sidebar />
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        <Banner title={data?.title} description={data?.description} />
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="flex flex-col gap-6 my-4 lg:bg-white lg:shadow-lg rounded-xl md:p-5"
                        >
                            {kategori === "Merchs"
                                ? data?.products.map((item, index) => {
                                    const merchItem = item as {
                                        produk: string;
                                        bahan: string;
                                        deskripsi: string;
                                        image: string;
                                    };
                                    return (
                                        <CardMerchs
                                            key={index}
                                            produk={merchItem.produk}
                                            bahan={merchItem.bahan}
                                            deskripsi={merchItem.deskripsi}
                                            image={merchItem.image}
                                        />
                                    );
                                })
                                : data?.products.map((item, index) => {
                                    const productItem = item as {
                                        produk: string;
                                        bahan: string;
                                        lengan: string;
                                        image: string;
                                        sizes: {
                                            size: string;
                                            lebar: number;
                                            panjang: number;
                                        }[];
                                    };
                                    return (
                                        <ProductCard
                                            key={index}
                                            produk={productItem.produk}
                                            bahan={productItem.bahan}
                                            lengan={productItem.lengan}
                                            image={productItem.image}
                                            sizes={productItem.sizes}
                                        />
                                    );
                                })}
                        </motion.div>
                    </div>

                </div>
                <WhatsappButton phoneNumber="6285178498346" message="Halo, saya ingin bertanya tentang HANV Konveksi" />
            </main>

            <FooterKonveksi />
        </>
    );
}