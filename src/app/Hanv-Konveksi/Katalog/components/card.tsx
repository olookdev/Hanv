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
            <div className="flex flex-col items-center justify-center lg:flex-row">
                {/* IMAGE */}
                <div className="w-full px-4 pt-4 lg:w-72 lg:px-0 lg:pt-4 lg:pl-4 shrink-0">
                    <div className="relative h-48 sm:h-60 md:h-80 lg:h-full lg:min-h-65 rounded-xl overflow-hidden bg-[#fafafa]">
                        {image ? (
                            <Image
                                src={image}
                                alt={produk}
                                fill
                                sizes="100vw"
                                className="object-cover rounded-xl transition-transform duration-500 hover:scale-105"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-[#f0f0f0] text-sm text-[#999]">
                                Gambar tidak tersedia
                            </div>
                        )}
                    </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1 min-w-0 w-full p-4 md:p-6">
                    {/* HEADER */}
                    <div className="mb-4">
                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1e1e1e]">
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

                            {lengan && (
                                <span
                                    className="
                                        px-3 py-1
                                        rounded-full
                                        bg-[#E96209]/10
                                        text-[#E96209]
                                        text-xs
                                        md:text-sm
                                        font-semibold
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
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-sm md:text-base text-[#1e1e1e]">
                                    Tabel Ukuran
                                </h3>
                                <span className="text-[10px] text-[#999] sm:hidden">
                                    Geser untuk lihat semua →
                                </span>
                            </div>

                            <div className="overflow-x-auto rounded-xl border border-[#eee] scrollbar-thin">
                                <table className="w-full min-w-max border-collapse text-center">
                                    <thead>
                                        <tr className="bg-[#E96209] text-white">
                                            <th className="sticky left-0 z-10 bg-[#E96209] p-2 sm:p-2.5 text-[10px] md:text-sm font-semibold text-left pl-3 min-w-[60px] sm:min-w-[70px]">
                                                Ukuran
                                            </th>

                                            {sizes.map((item) => (
                                                <th
                                                    key={item.size}
                                                    className="p-2 sm:p-2.5 text-[10px] md:text-sm font-semibold min-w-[42px] sm:min-w-[52px]"
                                                >
                                                    {item.size}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr className="even:bg-[#fafafa]">
                                            <td className="sticky left-0 z-10 p-2 sm:p-2.5 text-left pl-3 bg-[#fafafa] font-semibold text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[60px] sm:min-w-[70px]">
                                                Lebar
                                            </td>

                                            {sizes.map((item) => (
                                                <td
                                                    key={`l-${item.size}`}
                                                    className="p-2 sm:p-2.5 text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[42px] sm:min-w-[52px]"
                                                >
                                                    {item.lebar}
                                                </td>
                                            ))}
                                        </tr>

                                        <tr>
                                            <td className="sticky left-0 z-10 p-2 sm:p-2.5 text-left pl-3 bg-[#fafafa] font-semibold text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[60px] sm:min-w-[70px]">
                                                Panjang
                                            </td>

                                            {sizes.map((item) => (
                                                <td
                                                    key={`p-${item.size}`}
                                                    className="p-2 sm:p-2.5 text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[42px] sm:min-w-[52px]"
                                                >
                                                    {item.panjang}
                                                </td>
                                            ))}
                                        </tr>

                                        {hasLengan && (
                                            <tr>
                                                <td className="sticky left-0 z-10 p-2 sm:p-2.5 text-left pl-3 bg-[#fafafa] font-semibold text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[60px] sm:min-w-[70px]">
                                                    Lengan
                                                </td>

                                                {sizes.map((item) => (
                                                    <td
                                                        key={`lg-${item.size}`}
                                                        className="p-2 sm:p-2.5 text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[42px] sm:min-w-[52px]"
                                                    >
                                                        {item.lengan ?? "-"}
                                                    </td>
                                                ))}
                                            </tr>
                                        )}

                                        {hasBahu && (
                                            <tr>
                                                <td className="sticky left-0 z-10 p-2 sm:p-2.5 text-left pl-3 bg-[#fafafa] font-semibold text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[60px] sm:min-w-[70px]">
                                                    Bahu
                                                </td>

                                                {sizes.map((item) => (
                                                    <td
                                                        key={`bh-${item.size}`}
                                                        className="p-2 sm:p-2.5 text-[10px] md:text-sm text-[#3f3f3f] border-t border-[#eee] min-w-[42px] sm:min-w-[52px]"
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