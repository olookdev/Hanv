import Image from 'next/image';

type CardProps = {
    description: string;
    image: string;
};

export default function CardPortfolio({ description, image, }: CardProps) {
    return (
        <div className="flex w-full flex-col items-center justify-center">
            {/* Bagian Gambar / Icon */}
            <div className="relative flex items-center justify-center rounded-t-lg  bg-[#2B6EBC] h-21 w-25 sm:h-28 sm:w-35 md:h-37 md:w-50 xl:h-58 xl:w-80">
                <Image
                    src={image}
                    fill
                    alt=""
                    className="object-cover rounded-t-lg"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            <div className="h-17 w-28 sm:h-20 sm:w-40 xl:h-25 md:w-53 xl:w-85 p-1 md:p-2 bg-[#E96209] border-2 border-[#3f3f3f] rounded-lg shadow-lg flex items-center justify-center">
                <p className="text-xs md:text-sm xl:text-xl font-normal md:font-bold text-center text-[#fafafa]">{description}</p>
            </div>
        </div>
    );
}