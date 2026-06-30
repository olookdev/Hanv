import Link from "next/link";
import Image from "next/image";

type CardProps = {
    produk: string;
    href: string;
    image: string;
};

export default function CardKatalogBeranda({
    produk,
    image,
    href,
}: CardProps) {
    return (
        <Link href={href}>
            <div className="relative cursor-pointer flex items-center justify-center w-40 md:w-70 lg:w-100 h-40 md:h-70 lg:h-100 rounded-lg overflow-hidden shadow-sm">

                {/* Gambar */}
                <Image
                    src={image}
                    fill
                    alt={produk}
                    className="object-cover"
                />

                {/* Overlay gelap */}
                <div className="absolute inset-0 bg-[#3F3F3F]/50" />

                {/* Teks */}
                <p className="relative z-10 text-[#fafafa] text-2xl md:text-5xl font-bold text-center">
                    {produk}
                </p>

            </div>
        </Link>
    );
}