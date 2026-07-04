"use client";

import NavbarAdmin from "@/app/components/Admin/navbarAdmin";
import SidebarAdmin from "@/app/components/Admin/sidebarAdmin";

export default function Produk() {
    return (
        <main className="bg-[#fafafa] min-h-screen">
            <NavbarAdmin />

            <SidebarAdmin />

            <section className="flex-1 lg:pl-65 pt-15 min-h-screen transition-all duration-300">
            </section>
        </main>
    )
}