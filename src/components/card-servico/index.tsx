import Link from "next/link";
import { GlareCard } from "../ui/glare-card";


export function CardServico({link, titulo}: {link: string, titulo: string}) {
    return (
        <Link href={link} target="_blank">
        <GlareCard>
            <div className="h-[150px] w-[300px] text-[15px] text-center font-bold uppercase text-black/60 bg-gray-300 rounded-xl flex flex-col justify-center items-center text-gray-800 hover:bg-gray-400 px-4">
            {titulo}
            </div>
        </GlareCard>
        </Link>
    )
}