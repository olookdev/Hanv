import Image from "next/image";

type CardProps = {
    logo: string;
};

export default function CardRekanKami({ logo }: CardProps) {
    return (
        <div className="group relative flex h-24 md:h-28 w-full items-center justify-center rounded-2xl bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-lg">
            <div className="relative h-full w-full transition-all duration-300 ">
                <Image
                    src={logo}
                    alt=""
                    fill
                    className="object-contain"
                    sizes="180px"
                />
            </div>
        </div>
    );
}