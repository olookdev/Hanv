"use client";

import React, { useState } from "react";
import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import Image from "next/image";
import { motion } from "framer-motion";

import CardLayanan from "@/app/components/Konveksi/cardLayanan";
import FooterKonveksi from "@/app/components/Konveksi/footerKonveksi";
import CardKatalogBeranda from "@/app/components/Konveksi/cardKatalogBeranda";

import {
    Tag, BadgePercent, Spool, ShieldCheck, Speech, Wallpaper, Shirt, Package,
    ShoppingCart,
    RefreshCw,
    ClipboardCheck,
    Truck,
    UserCheck,
    Clock3, BadgeCheck,
    ArrowRight,
    MessageCircle,
    Sparkles,
    HelpCircle

} from "lucide-react";
import Link from "next/link";
import { div } from "framer-motion/client";

const MotionImage = motion(Image);

export default function Beranda() {
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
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
                duration: 1.0,
            },
        },
    };

    const articles = [
        {
            id: 1,
            description: "Potongan Harga",
            Icon: BadgePercent,
        },
        {
            id: 2,
            description: "Kelengkapan Mesin",
            Icon: Spool,
        },
        {
            id: 3,
            description: "Garansi 100%",
            Icon: ShieldCheck,
        },
        {
            id: 4,
            description: "Gratis Konsultasi",
            Icon: Speech,
        },
        {
            id: 5,
            description: "Gratis Desain",
            Icon: Wallpaper,
        },
        {
            id: 6,
            description: "Sampel Gratis",
            Icon: Shirt,
        },
        {
            id: 7,
            description: "Brand Eklusif",
            Icon: Tag,
        },
        {
            id: 8,
            description: "Bundling Spesial",
            Icon: Package,
        },
    ];

    const workflow = [
        {
            icon: ShoppingCart,
            title: "Pembelian\nbahan",
        },
        {
            icon: RefreshCw,
            title: "Mulai produksi",
        },
        {
            icon: ClipboardCheck,
            title: "Quality control",
        },
        {
            icon: Truck,
            title: "Mulai\npengiriman",
        },
        {
            icon: UserCheck,
            title: "Sampai ke\ncustomer",
        },
    ];

    const Katalog = [
        {
            id: 1,
            produk: "T-Shirt",
            image: "/katalog/tshirt/Kaos.png"
        },
        {
            id: 2,
            produk: "PDH",
            image: "/katalog/PDH/PDH.png"
        },
        {
            id: 3,
            produk: "Sport",
            image: "/katalog/Sport/jersey.png"
        },
        {
            id: 4,
            produk: "Jacket",
            image: "/katalog/jaket/Boomber.png"
        },
        {
            id: 5,
            produk: "Vest",
            image: "/katalog/Vest/Vest.png"
        },
        {
            id: 6,
            produk: "Jas",
            image: "/katalog/Jas/Almamater.png"
        },
        {
            id: 7,
            produk: "Merchs",
            image: "/katalog/T-Shirt/cover.png"
        },
    ];

    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // Data pertanyaan dan jawaban FAQ
    const faqData = [
        {
            question: "Area mana saja yang HANV layani?",
            answer: "HANV Konveksi melayani pemesanan "
        },
        {
            question: "Apakah ada minimal jumlah pemesanan (MOQ)?",
            answer: "Ya, minimal pemesanan di HANV Konveksi adalah 12 pcs (1 lusin)"
        },
        {
            question: "Apakah sayabisa pesan dengan desain sendiri?",
            answer: "Untuk kaos kami menyediakan Cotton Combed 24s/30s, sedangkan untuk hoodie/sweater kami menggunakan bahan Cotton Fleece atau Terry Door berkualitas premium."
        },
        {
            question: "Apakah bisa dibuatkan sampel terlebih dahulu?",
            answer: "Tentu saja bisa. Kami menyediakan layanan pembuatan sampel setelah Anda membayar down payment (DP) atau biaya pembuatan sampel terpisah."
        }

    ];

    // Fungsi untuk membuka/tutup dropdown
    const toggleFAQ = (index: number) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };

    const kanan = {
        initial: { opacity: 0, x: -100 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.3 },

    }

    const atas = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },

    }

    return (
        <main className="bg-[#fafafa]">
            <div className="flex flex-col min-h-screen bg-[#fafafa]">
                <NavbarKonveksi />

                {/* Main Hero Container */}
                <div className="relative flex-1 overflow-hidden min-h-[85vh] md:min-h-[calc(100vh-80px)] flex items-end md:items-center">

                    {/* Background Image & Overlay */}
                    <div className="absolute inset-0 w-full h-full">
                        <MotionImage
                            src="/Konveksi/hero.jpg"
                            alt="Proses Produksi HANV Konveksi"
                            fill
                            priority
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="object-cover object-bottom"
                        />
                        {/* Overlay Hitam Khusus HP: Memastikan teks putih terbaca jelas di atas gambar */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent md:bg-black/20 z-10"></div>
                    </div>

                    {/* Content Box (Oranye) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: -150 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="
                        /* Tata Letak & Z-Index */
                        relative md:absolute inset-x-0 md:inset-y-0 md:left-0 z-20 flex 
                        
                        bg-[#E96209]/70 backdrop-blur-sm px-5 items-top lg:items-center w-full pt-18 md:pt-20 h-screen
                        [clip-path:polygon(0%_0%,100%_0%,100%_35%,0%_55%,0%_100%)]
                        
                        md:bg-linear-to-r md:from-[#E96209] md:to-[#aa4d0f] md:backdrop-blur-none
                         lg:w-[55%] md:pl-12 md:pr-32 md:py-0
                        lg:[clip-path:polygon(0%_0%,70%_0%,90%_50%,70%_100%,0%_100%)]"
                    >
                        <div className="w-full max-w-xl mx-auto md:mx-0">
                            {/* Tagline Kecil */}
                            <motion.span
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="inline-block text-[10px] md:text-xs font-bold tracking-widest text-[#1e1e1e] bg-white px-2.5 py-1 rounded-full uppercase mb-3 shadow-sm"
                            >
                                Premium Apparel Manufacturer
                            </motion.span>

                            {/* Judul Utama */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-3 md:mb-6"
                            >
                                HANV <span className="text-[#1e1e1e] sm:inline md:drop-shadow-sm">KONVEKSI</span>
                            </motion.h1>

                            {/* Deskripsi */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 0.5 }}
                                className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed font-medium mb-6 md:mb-8"
                            >
                                Kami merupakan vendor pembuatan pakaian tepercaya untuk kebutuhan instansi, komunitas, maupun perusahaan Anda.
                                <span className="hidden md:inline">
                                    {" "}Hadir sebagai solusi satu pintu produksi sandang dengan proses transparan, harga kompetitif, dan jaminan garansi hasil produk.
                                </span>
                            </motion.p>

                            {/* Tombol Aksi (CTA) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9, duration: 0.5 }}
                                className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:gap-4"
                            >
                                <Link
                                    href="/Hanv-Konveksi/Pesan"
                                    className="group flex items-center justify-center gap-1.5 bg-[#1e1e1e] text-white hover:bg-[#333333] transition-all duration-200 font-semibold text-xs md:text-sm px-4 py-3 rounded-xl shadow-lg"
                                >
                                    <span className="truncate">Pesan Sekarang</span>
                                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1 hidden sm:inline" />
                                </Link>

                                <a
                                    href="https://wa.me/6289606758108"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="md:flex hidden items-center justify-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#E96209] transition-all duration-200 font-semibold text-xs md:text-sm px-4 py-3 rounded-xl"
                                >
                                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">Konsultasi</span>
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
            <section className="py-14 md:py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                        className="text-center mb-10 md:mb-16"
                    >
                        <h2 className="text-2xl md:text-5xl font-bold text-[#1e1e1e] tracking-tight">
                            Layanan Kami
                        </h2>
                        <p className="text-xs md:text-base text-[#6b6b6b] mt-3 max-w-xl mx-auto">
                            Fasilitas dan keuntungan yang Anda dapatkan setiap kali memesan di HANV Konveksi.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6"
                    >
                        {articles.map((article) => (
                            <motion.div
                                key={article.id}
                                variants={cardVariants}
                                whileHover={{ y: -6 }}
                                className="group relative flex flex-col items-center justify-center text-center gap-3 bg-white border border-[#eee] rounded-2xl p-5 md:p-8 shadow-sm hover:shadow-xl hover:border-[#2B6EBC]/30 transition-all duration-300"
                            >
                                <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-[#2B6EBC]/10 group-hover:bg-[#2B6EBC] transition-colors duration-300">
                                    <article.Icon
                                        className="w-6 h-6 md:w-8 md:h-8 text-[#2B6EBC] group-hover:text-white transition-colors duration-300"
                                        strokeWidth={2}
                                    />
                                </div>
                                <p className="text-[11px] md:text-sm font-semibold text-[#1e1e1e]">
                                    {article.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section className="relative bg-[#1e1e1e] py-14 md:py-24 overflow-hidden">
                {/* dekorasi */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#E96209]/10 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#E96209]/10 blur-3xl" />

                <div className="relative max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-center mb-10 md:mb-16"
                    >

                        <h2 className="text-2xl md:text-5xl font-bold text-white tracking-tight">
                            Alur Produksi
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-5 gap-2 md:gap-6">
                        {workflow.map((item, index) => {
                            const Icon = item.icon;
                            const isLast = index === workflow.length - 1;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.12,
                                        duration: 0.6,
                                    }}
                                    className="relative flex flex-col items-center text-center"
                                >
                                    {!isLast && (
                                        <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-linear-to-r from-[#E96209]/60 to-[#E96209]/10" />
                                    )}

                                    <div className="relative z-10 flex items-center justify-center w-10 h-10 md:w-16 md:h-16 rounded-full bg-[#2b2b2b] border border-[#E96209]/40 shadow-lg mb-2 md:mb-4">
                                        <Icon
                                            className="text-[#E96209] w-4 h-4 md:w-7 md:h-7"
                                            strokeWidth={2.2}
                                        />
                                        <span className="absolute -top-1.5 -right-1.5 md:-top-2 md:-right-2 flex items-center justify-center w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#E96209] text-white text-[8px] md:text-xs font-bold">
                                            {index + 1}
                                        </span>
                                    </div>

                                    <p className="text-white/90 font-medium text-[9px] md:text-sm leading-tight">
                                        {item.title}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <div className="py-2 md:py-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-10 md:mb-16"
                >

                    <h2 className="text-2xl md:text-5xl font-bold text-[#1e1e1e] tracking-tight">
                        Katalog
                    </h2>
                    <p className="text-xs md:text-base text-[#6b6b6b] mt-3 max-w-xl mx-auto">
                        Beragam jenis produk yang bisa Anda pesan sesuai kebutuhan.
                    </p>
                </motion.div>

                <div className="h-full flex justify-center">

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-2 gap-2 md:gap-5 justify-items-center content-center">

                        {Katalog.map((produk, index) => (
                            <motion.div
                                key={produk.id}
                                variants={cardVariants}
                                whileHover={{
                                    y: -8,
                                    scale: 1.03,
                                }}
                                className={
                                    index === Katalog.length - 1 && Katalog.length % 2 !== 0
                                        ? "col-span-2 flex justify-center"
                                        : ""
                                }
                            >
                                <CardKatalogBeranda
                                    produk={produk.produk}
                                    href={`/Hanv-Konveksi/Katalog/${produk.produk}`}
                                    image={produk.image}
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

            </div>

            <section className="bg-[#E96209] py-14 md:py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">

                    <motion.div
                        {...kanan}
                        transition={{ duration: 1.2 }}
                        className="relative overflow-hidden w-full rounded-3xl bg-[#1e1e1e] shadow-2xl"
                    >
                        {/* Dekorasi Background */}
                        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#E96209]/25" />
                        <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#E96209]/15" />

                        <div className="relative z-10 flex flex-col justify-center p-6 md:p-10 text-white w-full">
                            <div className="w-fit px-4 py-1 rounded-full bg-[#E96209] text-xs md:text-sm font-semibold mb-4">
                                Order Now
                            </div>

                            <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
                                Pesan Produk
                                <br />
                                Konveksi Anda
                            </h2>

                            <p className="text-white/70 mb-8 text-sm md:text-base">
                                Mulai dari kaos, hoodie, jersey, kemeja hingga kebutuhan custom lainnya.
                            </p>

                            <div className="space-y-4 mb-4 lg:mb-0">
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
                                        <BadgeCheck className="text-[#E96209] w-4 h-4" />
                                    </div>
                                    <span className="text-sm md:text-base">Kualitas bahan terbaik</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
                                        <Clock3 className="text-[#E96209] w-4 h-4" />
                                    </div>
                                    <span className="text-sm md:text-base">Pengerjaan cepat & tepat waktu</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
                                        <Shirt className="text-[#E96209] w-4 h-4" />
                                    </div>
                                    <span className="text-sm md:text-base">Custom sesuai kebutuhan</span>
                                </div>
                            </div>

                            <motion.a {...atas} transition={{ duration: 1, delay: 0.5 }}
                                href="/Hanv-Konveksi/Pesan"
                                className="w-full lg:hidden bg-[#E96209] text-white hover:brightness-110 cursor-pointer px-4 py-3 font-semibold text-sm rounded-xl mt-6 flex items-center justify-center gap-1.5 text-center transition-all"
                            >
                                Pesan Sekarang
                                <ArrowRight className="w-3.5 h-3.5" />
                            </motion.a>
                        </div>
                    </motion.div>

                    <div className="text-[#1e1e1e] max-w-lg hidden lg:flex flex-col">
                        <motion.h1 {...kanan} transition={{ duration: 1.2 }} className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
                            Ingin Memesan?
                        </motion.h1>
                        <motion.p {...atas} transition={{ duration: 1, delay: 0.4 }} className="text-sm md:text-lg text-[#1e1e1e]/80 mb-6">
                            Klik tombol dibawah untuk menuju ke halaman formulir pemesanan. Kami akan merespon segera.
                        </motion.p>
                        <motion.a {...atas} transition={{ duration: 1, delay: 0.6 }}
                            href="/Hanv-Konveksi/Pesan"
                            className="inline-flex items-center gap-2 w-fit bg-[#1e1e1e] text-white hover:bg-[#333333] cursor-pointer px-6 py-3 font-semibold text-sm md:text-base rounded-xl shadow-lg transition-all"
                        >
                            Pesan Sekarang
                            <ArrowRight className="w-4 h-4" />
                        </motion.a>
                    </div>
                </div>
            </section>


            <section className="py-14 md:py-24 px-4">
                <div className="max-w-6xl mx-auto lg:flex gap-10">
                    <div className="text-[#1e1e1e] lg:max-w-sm flex flex-col mb-8 lg:mb-0">
                        <motion.span
                            {...kanan}
                            transition={{ duration: 1 }}
                            className="inline-flex items-center gap-1.5 w-fit text-[10px] md:text-xs font-bold tracking-widest uppercase text-[#E96209] bg-[#E96209]/10 px-3 py-1.5 rounded-full mb-4"
                        >
                            <HelpCircle className="w-3.5 h-3.5" />
                            FAQ
                        </motion.span>
                        <motion.h1 {...kanan} transition={{ duration: 1.2 }} className="text-2xl md:text-5xl font-bold mb-4 leading-tight">
                            Masih Bingung?
                        </motion.h1>
                        <motion.div {...atas} transition={{ duration: 1, delay: 0.4 }}>
                            <p className="text-xs md:text-base text-[#6b6b6b] leading-relaxed">
                                Kami tahu setiap pelanggan memiliki kebutuhan yang berbeda. Berikut rangkuman tanya-jawab yang paling sering dicari untuk membantu Anda.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div {...atas} transition={{ duration: 1, delay: 0.6 }} className="space-y-3 w-full">
                        {faqData.map((item, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={index}
                                    className={`border rounded-2xl bg-white overflow-hidden transition-all duration-300 ${isOpen ? "border-[#2B6EBC]/40 shadow-md" : "border-[#eee] shadow-sm"
                                        }`}
                                >
                                    <button
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full flex cursor-pointer items-center gap-4 p-4 md:p-5 text-left hover:bg-[#fafafa] transition-colors"
                                    >
                                        <span
                                            className={`flex items-center justify-center shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full text-[11px] md:text-sm font-bold transition-colors duration-300 ${isOpen ? "bg-[#2B6EBC] text-white" : "bg-[#2B6EBC]/10 text-[#2B6EBC]"
                                                }`}
                                        >
                                            {index + 1}
                                        </span>

                                        <span className="flex-1 text-[#1e1e1e] font-semibold text-[12px] md:text-base">
                                            {item.question}
                                        </span>

                                        <svg
                                            className={`w-4 h-4 md:w-5 md:h-5 shrink-0 text-[#2B6EBC] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                                }`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M19 9l-7 7-7-7"
                                            ></path>
                                        </svg>
                                    </button>

                                    <div
                                        className={`transition-all duration-300 ease-in-out ${isOpen
                                            ? "max-h-40 opacity-100 px-4 md:px-5 pb-4 md:pb-5 pl-15 md:pl-17"
                                            : "max-h-0 opacity-0 pointer-events-none"
                                            }`}
                                    >
                                        <p className="text-[#6b6b6b] leading-relaxed text-[12px] md:text-base">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>
            <FooterKonveksi />
        </main >

    );

}

