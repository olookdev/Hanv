"use client";

import React, { useState } from "react";
import NavbarAdmin from "@/app/components/Admin/navbarAdmin";
import SidebarAdmin from "@/app/components/Admin/sidebarAdmin";

export default function Settings() {
    return (
        <main className="bg-[#fafafa] min-h-screen">
            <NavbarAdmin />

            <SidebarAdmin />
            <section className="flex-1 lg:pl-55 pt-10 min-h-screen transition-all duration-300">
                <div className="px-2 py-4 sm:p-6 md:p-8">
                    <h1 className="flex justify-center pb-5 text-2xl md:text-4xl font-bold tracking-tight text-gray-900">Pengaturan</h1>
                    <div className="border-black border shadow-lg p-5 h-full rounded-xl">
                        <div className="max-w-xl">
                            <label className="mb-2 block font-semibold">
                                Username :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                        </div>
                        <div className="max-w-xl">
                            <label className="mb-2 block font-semibold">
                                Password :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                        </div>
                    </div>
                    <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 border border-black shadow-lg p-4 md:p-5 rounded-xl">
                        <div className="flex-1 pb-8 md:pb-0 border-b md:border-0">
                            <label className="mb-2 block font-semibold">
                                Username Lama :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                            <label className="mb-2 mt-4 block font-semibold">
                                Username Baru :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                        </div>

                        <div className="flex-1">
                            <label className="mb-2 block font-semibold">
                                Password Lama :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                            <label className="mb-2 mt-4 block font-semibold">
                                Password Baru :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                            <label className="mb-2 mt-4 block font-semibold">
                                Ulangi Password Baru :
                            </label>
                            <input
                                className="w-full rounded-xl border p-3 text-sm md:text-base"
                            />
                        </div>
                        <div className="lg:col-span-2 flex flex-col md:flex-row gap-3 md:gap-5 justify-end">
                            <button className="w-full md:w-50 bg-[#fafafa] text-[#1a1a1a] hover:bg-[#3f3f3f]/80 hover:text-[#fafafa] border-2 border-[#3f3f3f] px-4 py-2 font-semibold rounded-lg">
                                Batal
                            </button>

                            <button className="w-full md:w-50 bg-[#2B6EBC] text-[#fafafa] hover:bg-[#2B6EBC]/80 border-2 border-[#3f3f3f] px-4 py-2 font-semibold rounded-lg">
                                Simpan
                            </button>
                        </div>

                    </div>
                </div>
            </section>

        </main>
    )
}