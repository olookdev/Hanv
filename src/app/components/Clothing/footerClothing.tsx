"used client";


import React from "react";
import Link from "next/link";

export default function FooterClothing() {
    return (
        <footer className="bg-[#1A1A1A] h-full w-full">
            <div className="lg:flex  text-[#fafafa] justify-center gap-10 content-center  py-15 px-4  ">
                <div className="max-w-xl flex flex-col ">
                    <div className="bg-[#444444] w-85 flex justify-center py-1 mb-5">
                        <h1 className="text-xl md:text-4xl font-bold">HANV CLOTHING</h1>
                    </div>
                    <p className="text-[12px] md:text-[16px]">Jl. Dr Setia Budi Gang Manggis 2 No. 179 RT.02/RW.04 Kel. Pondok Kacang Timur, Kec. Pondok Aren Tangerang Selatan, Banten</p>
                    <p className="pt-5 text-[12px] md:text-[16px]">Email : HanvApparel@gmail.com</p>

                </div>

                <div className="grid grid-cols-2 gap-10 md:gap-20 w-full max-w-2xl">

                    <div>
                        <h2 className="text-[16px] md:text-2xl pt-8 md-pt-5 font-bold mb-5">Tautan Cepat</h2>
                        <div className="flex flex-col gap-3 text-[12px] md:text-[16px]">
                            <Link href="/beranda" className=" hover:font-bold">Beranda</Link>
                            <Link href="/produk" className=" hover:font-bold">Katalog</Link>
                        </div>

                    </div>
                    <div>
                        <h2 className="text-[16px] md:text-2xl pt-8 md-pt-5 font-bold mb-5">Ikuti Kami</h2>
                        <div className="flex flex-col gap-3 text-[12px] md:text-[16px]">
                            <Link href="#" className=" hover:font-bold">Facebook</Link>
                            <Link href="#" className=" hover:font-bold">Instagram</Link>
                            <Link href="#" className=" hover:font-bold">Twitter</Link>
                        </div>
                    </div>

                </div>


            </div>
            <p className="text-center text-[12px] text-[#fafafa] py-5">&copy; {new Date().getFullYear()} HANV Clothing. All rights reserved.</p>
        </footer>
    );
}