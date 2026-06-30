"use client";

import React from "react";
import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import FooterKonveksi from "@/app/components/Konveksi/footerKonveksi";
import CardPortopolio from "@/app/components/Konveksi/cardPortopolio";
import CardRekanKami from "@/app/components/Konveksi/cardRekanKami";
import { motion } from "framer-motion";
import Image from "next/image";
export default function TentangKami() {

    const portopolio = [
        {
            id: 1,
            deskripsi: "Pusat Pelatihan Atlit",
        },
        {
            id: 2,
            deskripsi: "Pencak Silat SMPN 28 Tangerang",
        },
        {
            id: 3,
            deskripsi: "Padjadjaran Cimande",
        },
        {
            id: 4,
            deskripsi: "Taekwondo SMA  1 KIBIN",
        },
        {
            id: 5,
            deskripsi: "UKM Musik UBSI",
        },
        {
            id: 6,
            deskripsi: "Pencak Silat SMPN 3 Tangerang",
        },
        {
            id: 7,
            deskripsi: "Pusat Pelatihan Atlit",
        },
        {
            id: 8,
            deskripsi: "KABEBEPEQ SQUAD",
        },
        {
            id: 9,
            deskripsi: "HIMAIKOR UNTIRTA",
        },
        {
            id: 10,
            deskripsi: "Taekwondo SMP 1 Padelangan",
        },
        {
            id: 11,
            deskripsi: "PT Kotak Lingkaran Rezeki Indonesia",
        },
        {
            id: 12,
            deskripsi: "PT Master Pondasi Raya",
        },
        {
            id: 13,
            deskripsi: "Modern Pentathlon Indonesia Tangsel",
        },
        {
            id: 14,
            deskripsi: "Modern Pentathlon Indonesia Banten",
        },
        {
            id: 15,
            deskripsi: "UKM E-Sport UNPAM",
        },
        {
            id: 16,
            deskripsi: "Pusat Pelatihan Atlit Tangerang",
        },
    ];

    const rekanKami = [
        {
            id: 1,
            deskripsi: "Pusat",
        },
        {
            id: 2,
            deskripsi: "Pencak ",
        },
        {
            id: 3,
            deskripsi: " Cimande",
        },
        {
            id: 4,
            deskripsi: " KIBIN",
        },
        {
            id: 5,
            deskripsi: " UBSI",
        },
        {
            id: 6,
            deskripsi: " Tangerang",
        },
        {
            id: 7,
            deskripsi: " Atlit",
        },
        {
            id: 8,
            deskripsi: " SQUAD",
        },
        {
            id: 9,
            deskripsi: "HIMAIKOR ",
        },
        {
            id: 10,
            deskripsi: "Taekwondo ",
        },
        {
            id: 11,
            deskripsi: "Indonesia",
        },
        {
            id: 12,
            deskripsi: "Raya",
        },
    ];
    const kanan = {
        initial: { opacity: 0, x: -100 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.3 },

    }
    const kiri = {
        initial: { opacity: 0, x: 100 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.3 },

    }
    const atas = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },

    }
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1.5,
            },
        },
    };




    return (
        <main className="bg-[#fafafa] overflow-x-hidden">
            <NavbarKonveksi />
            <div className="flex flex-col h-full px-5 md:px-20 lg:px-30 2xl:px-65">
                <div className="relative bg-[#18120f] h-70 md:h-100 flex items-center justify-center rounded-b-[70px] overflow-hidden">
                    <Image
                        src="/Konveksi/heroTentangKami.jpg"
                        alt="Proses Produksi HANV Konveksi"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>
                <motion.h1 {...kanan} transition={{ duration: 1.5 }} className="text-[#3f3f3f] text-2xl md:text-4xl lg:text-6xl font-bold mt-5 md:mt-10">Tentang <span className="text-[#E96209]">Kami</span></motion.h1>
                <br />
                <motion.p
                    {...atas} transition={{ delay: 0.7, duration: 1.0 }}
                    className="">Hanv Konveksi adalah perusahaan yang bergerak di bidang vendor konveksi pakaian dengan fokus utama pada produksi berbagai jenis apparel berkualitas tinggi. Kami hadir untuk menjawab kebutuhan individu, komunitas, organisasi, maupun perusahaan yang ingin memiliki pakaian dengan desain sesuai keinginan, harga terjangkau, dan kualitas terbaik.
                    <br /><br />
                    Kami selalu mengutamakan kualitas, ketepatan waktu, dan kepuasan pelanggan. Dengan tim berpengalaman dan peralatan produksi modern, Hanv Konveksi berkomitmen menjadi mitra terpercaya dalam penyediaan berbagai kebutuhan pakaian custom, baik untuk skala kecil maupun besar.
                    <br /><br />
                    Sebagai perwujudan dari keiinginan kami sebagai mitra konveksi terpercaya, Hanv Konveksi hadir dengan nilai visi dan misi yang mengedepankan kepercayaan antar mitra dan cutomer</motion.p>

                <motion.h1 {...kanan} transition={{ duration: 1.5 }} className="text-[#3f3f3f] text-2xl md:text-4xl lg:text-6xl font-bold mt-5 md:mt-10">Visi</motion.h1>
                <br />
                <motion.p {...kanan} transition={{ delay: 0.7, duration: 1.0 }}>Menjadi vendor konveksi yang terpercaya, inovatif, dan mampu bersaing di industri apparel lokal maupun nasional.</motion.p>
                {/* KODE BAGIAN MISI YANG BARU */}
                <div className="flex flex-col items-end text-right gap-3 w-full">
                    <div className="w-full">
                        <motion.h1
                            {...kiri}
                            transition={{ duration: 1.5 }}
                            className="text-[#E96209] text-2xl md:text-4xl lg:text-6xl font-bold mt-2"
                        >
                            Misi
                        </motion.h1>
                    </div>

                    <div className="w-full">
                        <motion.p
                            {...kiri}
                            transition={{ delay: 0.2, duration: 1.0 }}
                        >
                            Memberikan layanan konveksi dengan kualitas terbaik <br /><br />
                            Menghadirkan produk apparel yang nyaman, awet, dan sesuai tren<br /><br />
                            Membangun hubungan jangka panjang dengan pelanggan melalui pelayanan profesional
                        </motion.p>
                    </div>
                </div>
                <motion.h1 {...atas} transition={{ duration: 1.5 }} className="text-[#3f3f3f] text-2xl md:text-4xl lg:text-6xl font-bold mt-5 md:mt-15 flex justify-center">Portopolio <span className="text-[#E96209]">Kami</span></motion.h1>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-3 gap-2 md:gap-5 justify-center items-center mt-5 md:mt-10">
                    {portopolio.map((item, index) => {
                        const isLastAndAlone = index === portopolio.length - 1 && portopolio.length % 3 === 1;

                        return (
                            <motion.div
                                key={item.id}
                                variants={cardVariants}
                                className={isLastAndAlone ? "col-span-3 flex justify-center" : ""}
                            >
                                <CardPortopolio description={item.deskripsi} />
                            </motion.div>
                        );
                    })}
                </motion.div>
                <motion.div {...atas} transition={{ duration: 1.5 }} className="h-full bg-[#2B6EBC] rounded-xl my-5 py-5 flex flex-col items-center justify-center">
                    <motion.h1 {...atas} transition={{ delay: 0.5, duration: 1.0 }} className="text-[#fafafa] text-2xl md:text-4xl lg:text-6xl font-bold flex justify-center">Rekan Kami</motion.h1>
                    <div className="grid grid-cols-6 gap-y-4 gap-x-7 justify-center items-center mt-5 md:mt-10">
                        {rekanKami.map((item, index) => {
                            const isLastAndAlone = index === portopolio.length - 1 && portopolio.length % 3 === 1;

                            return (
                                <div
                                    key={item.id}
                                    className={isLastAndAlone ? "col-span-3 flex justify-center" : ""}
                                >
                                    <CardRekanKami description={item.deskripsi} />
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            <FooterKonveksi />
        </main>
    );
}
