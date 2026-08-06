import Image from "next/image";

type CardProps = {
    logo: string;
};

export default function CardRekanKami({ logo }: CardProps) {
    return (
        <div className="group relative flex h-14 sm:h-24 md:h-28 w-full items-center justify-center rounded-lg sm:rounded-2xl bg-white/95 backdrop-blur-sm p-2 sm:p-4 shadow-lg ring-1 ring-white/20 transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(233,98,9,0.35)] hover:ring-[#E96209]/40">
            <div className="relative h-full w-full">
                <Image
                    src={logo}
                    alt="Logo Rekan"
                    fill
                    className="object-contain"
                    sizes="180px"
                />
            </div>
        </div>
    );
}