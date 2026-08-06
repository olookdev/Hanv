"used client";


import React from "react";
import Link from "next/link";

export default function FooterKonveksi() {
    return (
        <footer className="bg-[#1a1a1a] h-full w-full">
            <div className="lg:flex text-[#fafafa] justify-center gap-10 content-center py-10 px-4  ">
                <div className="max-w-xl flex flex-col ">
                    <h1 className="text-xl md:text-4xl font-bold mb-5">HANV KONVEKSI</h1>
                    <p className="text-[12px] md:text-[16px]">Jl. Dr Setia Budi Gang Manggis 2 No. 179 RT.02/RW.04 Kel. Pondok Kacang Timur, Kec. Pondok Aren Tangerang Selatan, Banten</p>
                    <a
                        href="mailto:hanvapparel@gmail.com"
                        className="pt-5 text-[12px] md:text-[16px] block hover:underline hover:text-[#E96209]"
                    >
                        Email : hanvapparel@gmail.com
                    </a>

                </div>

                <div className="grid grid-cols-2 gap-10 md:gap-20 w-full max-w-2xl">

                    <div>
                        <h2 className="text-[16px] md:text-2xl pt-8 md-pt-5 font-bold mb-5">Tautan Cepat</h2>
                        <div className="flex flex-col gap-3 text-[12px] md:text-[16px]">
                            <Link href="/Hanv-Konveksi/Beranda" className="hover:text-[#E96209] hover:font-bold">Beranda</Link>
                            <Link href="/Hanv-Konveksi/Katalog" className="hover:text-[#E96209] hover:font-bold">Katalog</Link>
                            <Link href="/Hanv-Konveksi/Pesan" className="hover:text-[#E96209] hover:font-bold">Pesan</Link>
                            <Link href="/Hanv-Konveksi/Tentang-Kami" className="hover:text-[#E96209] hover:font-bold">Tentang Kami</Link>
                        </div>

                    </div>
                    <div>
                        <h2 className="text-[16px] md:text-2xl pt-8 md-pt-5 font-bold mb-5">Ikuti Kami</h2>
                        <div className="flex flex-col gap-3 text-[12px] md:text-[16px]">
                            <Link href="https://www.tiktok.com/@hanvapparel?_r=1&_t=ZS-98ebe8BgiEX" className="hover:text-[#E96209] hover:font-bold">TikTok</Link>
                            <Link href="https://www.instagram.com/hanv.apparel?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="hover:text-[#E96209] hover:font-bold">Instagram</Link>
                        </div>
                    </div>

                </div>


            </div>
            <p className="text-center text-[12px] text-[#fafafa] py-2">&copy; {new Date().getFullYear()} HANV Konveksi. All rights reserved.</p>
        </footer>
    );
}