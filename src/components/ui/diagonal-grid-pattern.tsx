"use client"

import type React from "react"
import { cn } from "@/lib/utils"

export const DiagonalGridPattern = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("absolute inset-0 opacity-30", className)}
      style={{
        backgroundImage: `
          linear-gradient(
            135deg,
            rgba(144, 238, 144, 0.1) 1px,
            transparent 1px
          ),
          linear-gradient(
            45deg,
            rgba(144, 238, 144, 0.1) 1px,
            transparent 1px
          )
        `,
        backgroundSize: "30px 30px",
      }}
      {...props}
    />
  )
}

