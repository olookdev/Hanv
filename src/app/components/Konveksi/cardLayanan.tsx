import { LucideIcon } from "lucide-react";

type CardProps = {
    description: string;
    Icon: LucideIcon;
};

export default function CardLayanan({ description, Icon }: CardProps) {
    return (
        <div className="
          
            w-22 h-22 md:w-36 md:h-36 lg:w-48 lg:h-48 
            flex flex-col items-center justify-center text-center p-3 gap-2
            
            bg-[#2B6EBC] text-white rounded-xl 
            border border-white/10 shadow-md
                        
            transition-all duration-300 ease-in-out
            hover:shadow-xl hover:-translate-y-0.5 hover:bg-[#245fa3]
            cursor-pointer select-none
        ">
            {/* Wrapper Icon untuk efek subtle background jika diinginkan, atau cukup icon langsung */}
            <div className="p-1 md:p-2 bg-white/10 rounded-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                <Icon className="w-6 h-6 md:w-10 md:h-10 lg:w-14 lg:h-14 stroke-[1.75]" />
            </div>

            <p className="text-[10px] md:text-sm lg:text-base font-semibold tracking-wide leading-tight px-1 text-white/90">
                {description}
            </p>
        </div>
    );
}