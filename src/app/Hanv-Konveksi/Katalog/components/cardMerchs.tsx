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
                border-[#1a1a1a]
                rounded-2xl
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                overflow-hidden
            "
        >
            <div className="flex flex-col items-center md:items-start justify-center lg:flex-row">

                {/* IMAGE */}
                <div className="lg:w-72 w-60 shrink-0">
                    <div className="relative h-60 md:h-80 lg:h-full min-h-65">

                        {image ? (
                            <Image
                                src={image}
                                alt={produk}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-[#2B6EBC] flex items-center justify-center text-white font-semibold">
                                {produk}
                            </div>
                        )}

                    </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 p-4 md:p-6">

                    <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                        {produk}
                    </h2>

                    <div className="flex flex-wrap gap-2 mt-3">

                        <span
                            className=" 
                                px-3 py-1
                                rounded-full
                                bg-blue-100
                                text-blue-700
                                text-xs
                                md:text-sm
                                font-medium
                            "
                        >
                            Bahan: {bahan}
                        </span>

                    </div>

                    {deskripsi && (
                        <div className="mt-4">
                            <h3 className="font-semibold text-gray-700 mb-2">
                                Deskripsi
                            </h3>

                            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                {deskripsi}
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}