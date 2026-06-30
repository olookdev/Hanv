type Props = {
    title: string;
    description: string;
}

export default function Banner({ title, description }: Props) {

    return (

        <div className="bg-[#2B6EBC] h-45 rounded-xl px-2  text-center flex flex-col justify-center items-center text-white">

            <h1 className="text-5xl font-bold">

                {title}

            </h1>

            <p className="mt-3 text-sm">

                {description}

            </p>

        </div>

    )

}