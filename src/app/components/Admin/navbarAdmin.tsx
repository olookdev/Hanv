"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarAdmin() {

    return (
        <>
            <nav className="fixed top-0 left-0 w-full h-13 bg-white z-20 border-b border-[#1a1a1a] pl-11 lg:pl-10 flex items-center">
                <h1 className="text-xl font-bold text-[#1a1a1a]">HANV Admin</h1>
            </nav>
        </>
    );
}