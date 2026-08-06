"use client";

import React from "react";
import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import FooterKonveksi from "@/app/components/Konveksi/footerKonveksi";
import CardPortopolio from "@/app/components/Konveksi/cardPortopolio";
import CardRekanKami from "@/app/components/Konveksi/cardRekanKami";
import { motion } from "framer-motion";
import Image from "next/image";
import WhatsappButton from "@/app/components/Konveksi/whatsappButton";
export default function TentangKami() {

    const portopolio = [
        {
            id: 1,
            deskripsi: "HIMAIKOR UNTIRTA",
            image: "/portopolio/himaikor.AVIF"
        },
        {
            id: 2,
            deskripsi: "Pencak Silat SMPN 28 Tangerang",
            image: "/portopolio/smpn28.AVIF"
        },
        {
            id: 3,
            deskripsi: "Padjadjaran Cimande",
            image: "/portopolio/cimande.AVIF"
        },
        {
            id: 4,
            deskripsi: "Taekwondo SMA  1 KIBIN",
            image: "/portopolio/sma1kibin.AVIF"
        },
        {
            id: 5,
            deskripsi: "UKM Musik UBSI",
            image: "/portopolio/ukm_musik.AVIF"
        },
        {
            id: 6,
            deskripsi: "Pencak Silat SMPN 3 Tangerang",
            image: "/portopolio/smpn3.AVIF"
        },
        {
            id: 7,
            deskripsi: "Pelatihan Atlit",
            image: "/portopolio/pelatihan_atlit.AVIF"
        },
        {
            id: 8,
            deskripsi: "KABEBEPEQ SQUAD",
            image: "/portopolio/riski.AVIF"
        },
        {
            id: 9,
            deskripsi: "Pusat Pelatihan Atlit Tangerang",
            image: "/portopolio/atlit_tangerang.AVIF"
        },
        {
            id: 10,
            deskripsi: "Taekwondo SMP 1 Padelangan",
            image: "/portopolio/taekwondo_smp1.AVIF"
        },
        {
            id: 11,
            deskripsi: "PT Kotak Lingkaran Rezeki Indonesia",
            image: "/portopolio/PTkotak.AVIF"
        },
        {
            id: 12,
            deskripsi: "PT Master Pondasi Raya",
            image: "/portopolio/PTmaster.AVIF"
        },
        {
            id: 13,
            deskripsi: "Modern Pentathlon Indonesia Tangsel",
            image: "/portopolio/MPItangsel.AVIF"
        },
        {
            id: 14,
            deskripsi: "Modern Pentathlon Indonesia Banten",
            image: "/portopolio/MPIbanten.AVIF"
        },
        {
            id: 15,
            deskripsi: "UKM E-Sport UNPAM",
            image: "/portopolio/unpam.AVIF"
        },


    ];

    const rekanKami = [
        { id: 1, logo: "/rekan/logo1.png" },
        { id: 2, logo: "/rekan/logo2.AVIF" },
        { id: 3, logo: "/rekan/logo3.AVIF" },
        { id: 4, logo: "/rekan/logo4.AVIF" },
        { id: 5, logo: "/rekan/logo5.AVIF" },
        { id: 6, logo: "/rekan/logo6.AVIF" },
        { id: 7, logo: "/rekan/logo7.AVIF" },
        { id: 8, logo: "/rekan/logo8.AVIF" },
        { id: 9, logo: "/rekan/logo9.AVIF" },
        { id: 10, logo: "/rekan/logo10.AVIF" },
        { id: 11, logo: "/rekan/logo11.AVIF" },
        { id: 12, logo: "/rekan/logo12.AVIF" },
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
                                <CardPortopolio description={item.deskripsi} image={item.image} />
                            </motion.div>
                        );
                    })}
                </motion.div>

                <div className="text-center mt-20 md:mt-40 mb-3">

                    <motion.h1
                        {...atas}
                        transition={{ delay: 0.3, duration: 1.0 }}
                        className="text-[#3f3f3f] text-2xl md:text-4xl lg:text-6xl font-bold"
                    >
                        Rekan <span className="text-[#E96209]">Kami</span>
                    </motion.h1>

                    <p className="text-xs md:text-sm text-[#1a1a1a] mt-3 max-w-lg mx-auto">
                        Beberapa mitra, komunitas, dan instansi yang telah mempercayakan kebutuhan apparel mereka kepada kami
                    </p>
                </div>

            </div>

            <div className="relative w-full overflow-hidden bg-[#2B6EBC] py-6 sm:py-14 md:py-20 px-3 sm:px-5 md:px-20">

                {/* Garis aksen tipis oranye di atas & bawah section */}
                <div className="pointer-events-none absolute top-0 left-0 h-1 w-full bg-linear-to-r from-transparent via-[#E96209] to-transparent" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-transparent via-[#E96209] to-transparent" />

                <div className="relative z-10 max-w-8xl mx-auto">
                    <div className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl">
                        {/* Fade kiri & kanan disamakan dengan warna background BIRU */}
                        <div className="pointer-events-none absolute rounded-xl sm:rounded-2xl left-0 top-0 z-10 h-full w-6 sm:w-12 md:w-28 bg-linear-to-r from-[#2B6EBC] to-transparent" />
                        <div className="pointer-events-none absolute rounded-xl sm:rounded-2xl right-0 top-0 z-10 h-full w-6 sm:w-12 md:w-28 bg-linear-to-l from-[#2B6EBC] to-transparent" />

                        <div className="flex w-max animate-marquee gap-2 sm:gap-4 md:gap-6">
                            {[...rekanKami, ...rekanKami].map((item, idx) => (
                                <div key={`${item.id}-${idx}`} className="w-16 sm:w-36 md:w-44 shrink-0">
                                    <CardRekanKami logo={item.logo} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
    @keyframes marquee {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-50%);
        }
    }
    .animate-marquee {
        animation: marquee 25s linear infinite;
    }
    @media (max-width: 640px) {
        .animate-marquee {
            animation-duration: 14s;
        }
    }
    .animate-marquee:hover {
        animation-play-state: paused;
    }
`}</style>
            <FooterKonveksi />
            <WhatsappButton phoneNumber="6285178498346" message="Halo, saya ingin bertanya tentang HANV Konveksi" />
        </main>
    );
}
