import Link from "next/link";
import { GlareCard } from "../ui/glare-card";
import { GlowingEffect } from "../ui/glowing-effect";


export function CardServico({link, titulo}: {link: string, titulo: string}) {
    return (
        <Link href={link} target="_blank">
        <GlareCard>
            <div className="h-[150px] w-[300px] text-[15px] font-bold uppercase text-black/60 bg-gray-300 rounded-xl flex flex-col justify-center items-center text-gray-800 hover:bg-gray-400">
            {titulo}
            </div>
        </GlareCard>
        </Link>
    )
}