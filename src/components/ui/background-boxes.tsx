"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export const BackgroundBoxes = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const rows = 8
  const cols = 16

  const [boxes, setBoxes] = useState<{ x: number; y: number; color: string }[]>([])

  useEffect(() => {
    const newBoxes = []
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const color = Math.random() > 0.5 ? "green" : "gray"
        newBoxes.push({ x: j, y: i, color })
      }
    }
    setBoxes(newBoxes)
  }, [])

  return (
    <div className={cn("flex items-center justify-center overflow-hidden", className)} {...props}>
      <div className="relative h-full w-full">
        {boxes.map((box, idx) => (
          <motion.div
            key={idx}
            className={`absolute ${
              box.color === "green" ? "bg-green-300/30" : "bg-gray-300/30"
            } backdrop-blur-sm rounded-lg`}
            initial={{
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              opacity: [0, 0.5, 0.2],
              scale: [0.5, 1, 0.8],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              delay: Math.random() * 2,
            }}
            style={{
              width: `${100 / cols}%`,
              height: `${100 / rows}%`,
              left: `${(box.x * 100) / cols}%`,
              top: `${(box.y * 100) / rows}%`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

