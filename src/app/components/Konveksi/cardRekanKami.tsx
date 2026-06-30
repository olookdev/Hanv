import Image from 'next/image';

type CardProps = {
    description: string;
};

export default function CardRekanKami({ description }: CardProps) {
    return (



        <div className="h-40 w-40  p-1 md:p-2 bg-[#E96209] border-2 border-[#3f3f3f] rounded-lg shadow-lg flex items-center justify-center">
            <p className="text-xs  font-bold text-center text-[#fafafa]">{description}</p>
        </div>

    );
}