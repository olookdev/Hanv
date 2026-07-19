import Image from "next/image";

type Props = {
    produk: string;
    bahan: string;
    lengan?: string;
    image?: string;
    sizes: Size[];
};

type Size = {
    size: string;
    lebar: number;
    panjang: number;
    lengan?: number | null;
    bahu?: number | null;
};

export default function Card({
    produk,
    bahan,
    lengan,
    image,
    sizes,
}: Props) {
    const hasLengan = sizes.some((item) => item.lengan);
    const hasBahu = sizes.some((item) => item.bahu);
    return (
        <div
            className="
                bg-white
                border
                border-[#1a1a1a]
                rounded-lg
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                overflow-hidden
            "
        >
            <div className="flex flex-col items-center justify-center lg:flex-row">
                {/* IMAGE */}
                <div className="lg:w-72 pt-4 lg:pt-0 w-60 shrink-0">
                    <div className="relative  lg:ml-3 h-60 md:h-80 lg:h-full min-h-65 ">
                        {image ? (
                            <Image
                                src={image}
                                alt={produk}
                                fill
                                sizes="100vw"
                                className="object-cover rounded-lg"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-sm text-gray-500">
                                Gambar tidak tersedia
                            </div>
                        )}
                    </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 p-4 md:p-6">
                    {/* HEADER */}
                    <div className="mb-4">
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

                            {lengan && (
                                <span
                                    className="
                                        px-3 py-1
                                        rounded-full
                                        bg-orange-100
                                        text-orange-700
                                        text-xs
                                        md:text-sm
                                        font-medium
                                    "
                                >
                                    Lengan: {lengan}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* TABEL UKURAN */}
                    {sizes.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-gray-700 mb-3">
                                Tabel Ukuran
                            </h3>

                            <div className="overflow-x-auto">

                                <table className="w-full border-collapse ">
                                    <thead>
                                        <tr className="bg-[#E96209] text-white">
                                            <th className="border border-[#1a1a1a] p-2 text-[11px] md:text-sm">
                                                Ukuran
                                            </th>

                                            {sizes.map((item) => (
                                                <th
                                                    key={item.size}
                                                    className="border border-[#1a1a1a] p-2 text-[11px] md:text-sm"
                                                >
                                                    {item.size}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>


                                        <tr>
                                            <td className="border p-2 bg-gray-100 font-semibold text-[11px] md:text-sm">
                                                Lebar
                                            </td>

                                            {sizes.map((item) => (
                                                <td
                                                    key={`l-${item.size}`}
                                                    className="border p-2 text-center text-[11px] md:text-sm"
                                                >
                                                    {item.lebar}
                                                </td>
                                            ))}
                                        </tr>

                                        <tr>
                                            <td className="border p-2 bg-gray-100 font-semibold text-[11px] md:text-sm">
                                                Panjang
                                            </td>

                                            {sizes.map((item) => (
                                                <td
                                                    key={`p-${item.size}`}
                                                    className="border p-2 text-center text-[11px] md:text-sm"
                                                >
                                                    {item.panjang}
                                                </td>
                                            ))}
                                        </tr>
                                        {hasLengan && (
                                            <tr>
                                                <td className="border p-2 bg-gray-100 font-semibold text-[11px] md:text-sm">
                                                    Lengan
                                                </td>

                                                {sizes.map((item) => (
                                                    <td
                                                        key={`lg-${item.size}`}
                                                        className="border p-2 text-center text-[11px] md:text-sm"
                                                    >
                                                        {item.lengan ?? "-"}
                                                    </td>
                                                ))}
                                            </tr>
                                        )}
                                        {hasBahu && (
                                            <tr>
                                                <td className="border p-2 bg-gray-100 font-semibold text-[11px] md:text-sm">
                                                    Bahu
                                                </td>

                                                {sizes.map((item) => (
                                                    <td
                                                        key={`lg-${item.size}`}
                                                        className="border p-2 text-center text-[11px] md:text-sm"
                                                    >
                                                        {item.bahu ?? "-"}
                                                    </td>
                                                ))}
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}