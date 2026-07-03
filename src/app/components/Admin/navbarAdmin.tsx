"use client";

export default function NavbarAdmin() {
    return (
        <nav className="fixed top-0 left-0 w-full h-16 bg-white/80 backdrop-blur-md z-20 border-b border-slate-100 px-6 pl-16 lg:pl-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
                <h1 className="text-lg font-semibold text-slate-800 tracking-tight">
                    HANV Admin
                </h1>
            </div>
        </nav>
    );
}