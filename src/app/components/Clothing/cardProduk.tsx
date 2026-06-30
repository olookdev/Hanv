"use client";

import { ChevronRight } from "lucide-react";
import Image from 'next/image';

export default function CardProduk() {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className='shadow-lg border-2 cursor-pointer hover:scale-105 duration-200'>
                <div className='h-80 w-70 bg-gray-400 border-b-2'></div>
                <div className='h-25 w-70 bg-[#1a1a1a] flex p-2 items-center'>
                    <div className='flex flex-1 flex-col text-[#fafafa]'>
                        <p>Baju Mantep </p>
                        <p className=''>Rp. 50.000</p>
                    </div>
                    <div className=' rounded-full h-12 w-12 hover:scale-105 cursor-pointer bg-[#fafafa] flex items-center justify-center'>
                        <ChevronRight size={50} />
                    </div>
                </div>
            </div>


        </div>
    );
}