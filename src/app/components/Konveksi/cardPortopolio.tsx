import Image from "next/image";

type CardProps = {
    description: string;
    image: string;
};

export default function CardPortfolio({ description, image }: CardProps) {
    return (
        <div className="flex w-full flex-col overflow-hidden rounded-xl border-2 border-[#3f3f3f] shadow-lg">
            {/* Bagian Gambar */}
            <div className="relative w-full aspect-square sm:aspect-4/3 bg-[#2B6EBC]">
                <Image
                    src={image}
                    fill
                    alt={description}
                    className="object-cover"
                    sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 320px"
                />
            </div>

            {/* Bagian Deskripsi */}
            <div className="flex min-h-12 sm:min-h-16 md:min-h-20 items-center justify-center bg-[#E96209] p-1.5 sm:p-2 md:p-3">
                <p className="line-clamp-2 text-center text-[10px] sm:text-xs md:text-sm xl:text-base font-semibold text-[#fafafa] leading-tight">
                    {description}
                </p>
            </div>
        </div>
    );
}