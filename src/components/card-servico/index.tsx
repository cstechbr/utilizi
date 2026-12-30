"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function CardServico({ link, titulo }: { link: string; titulo: string; implementado?: boolean }) {
  return (
    <Link href={link}>
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="h-[150px] w-[300px] rounded-xl overflow-hidden shadow-md transition-all duration-300 group"
      >
        <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col justify-center items-center p-4 group-hover:from-green-100 group-hover:to-green-200 transition-all duration-300">
          <h3 className="text-[16px] font-bold text-center uppercase text-gray-800 group-hover:text-green-800 transition-colors duration-300">
            {titulo}
          </h3>
          <div className="mt-3 w-12 h-1 bg-green-500 rounded-full transform origin-left group-hover:w-24 transition-all duration-300"></div>
        </div>
      </motion.div>
    </Link>
  )
}




