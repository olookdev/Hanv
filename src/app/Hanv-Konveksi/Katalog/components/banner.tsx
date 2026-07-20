type Props = {
    title: string;
    description: string;
}

export default function Banner({ title, description }: Props) {

    return (

        <div className="relative overflow-hidden bg-linear-to-r from-[#2B6EBC] to-[#377ccc] min-h-36 md:h-48 rounded-2xl px-5 md:px-8 text-center flex flex-col justify-center items-center text-white shadow-lg py-8">

            {/* Dekorasi lingkaran */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-14 -left-10 w-40 h-40 rounded-full bg-black/10" />

            <h1 className="relative text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                {title}
            </h1>

            <p className="relative mt-3 text-xs md:text-sm text-white/85 max-w-lg leading-relaxed">
                {description}
            </p>

        </div>

    )

}