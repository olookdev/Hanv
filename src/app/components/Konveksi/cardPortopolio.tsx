import Image from 'next/image';

type CardProps = {
    description: string;
};

export default function CardPortfolio({ description }: CardProps) {
    return (
        <div className="flex w-full flex-col items-center justify-center">
            {/* Bagian Gambar / Icon */}
            <div className="flex items-center justify-center rounded-t-lg  bg-[#2B6EBC] h-20 w-25 sm:h-28 sm:w-35 md:h-35 md:w-50 xl:h-55 xl:w-80">
            </div>

            {/* Bagian Deskripsi */}
            {/* h-25 w-25 sm:h-35 sm:w-35 md:h-45 md:w-45 xl:h-70 xl:w-70 */}
            <div className="h-17 w-28 sm:h-20 sm:w-40 xl:h-25 md:w-53 xl:w-85 p-1 md:p-2 bg-[#E96209] border-2 border-[#3f3f3f] rounded-lg shadow-lg flex items-center justify-center">
                <p className="text-xs md:text-sm xl:text-xl font-bold text-center text-[#fafafa]">{description}</p>
            </div>
        </div>
    );
}