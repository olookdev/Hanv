import Image from "next/image";

type MerchProps = {
    produk: string;
    bahan: string;
    deskripsi?: string;
    image?: string;
};

export default function CardMerchs({
    produk,
    bahan,
    deskripsi,
    image,
}: MerchProps) {
    return (
        <div
            className="
                bg-white
                border
                border-[#eee]
                rounded-2xl
                shadow-sm
                hover:shadow-xl
                hover:border-[#E96209]/30
                transition-all
                duration-300
                overflow-hidden
            "
        >
            <div className="flex flex-col items-center md:items-start justify-center lg:flex-row">

                {/* IMAGE */}
                <div className="lg:w-72 p4-4 lg:py-4 lg:pl-4 w-60 shrink-0">
                    <div className="relative h-60 md:h-80 lg:h-full min-h-65 rounded-xl overflow-hidden bg-[#fafafa]">

                        {image ? (
                            <Image
                                src={image}
                                alt={produk}
                                fill
                                sizes="100vw"
                                className="object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-linear-to-br from-[#E96209] to-[#c9530a] flex items-center justify-center text-white font-semibold text-center px-4">
                                {produk}
                            </div>
                        )}

                    </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 min-w-0 p-4 md:p-6">

                    <h2 className="text-xl md:text-2xl font-bold text-[#1e1e1e]">
                        {produk}
                    </h2>

                    <div className="flex flex-wrap gap-2 mt-3">

                        <span
                            className=" 
                                px-3 py-1
                                rounded-full
                                bg-[#1e1e1e]/5
                                text-[#1e1e1e]
                                text-xs
                                md:text-sm
                                font-semibold
                            "
                        >
                            Bahan: {bahan}
                        </span>

                    </div>

                    {deskripsi && (
                        <div className="mt-4">
                            <h3 className="font-semibold text-sm md:text-base text-[#1e1e1e] mb-2">
                                Deskripsi
                            </h3>

                            <p className="text-sm md:text-base text-[#6b6b6b] leading-relaxed">
                                {deskripsi}
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}