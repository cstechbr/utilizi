"use client"

import { NavbarMenu } from "@/components/navmenu"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

function generateRG() {
  const num1 = Math.floor(Math.random() * 99) + 1
  const num2 = Math.floor(Math.random() * 999) + 1
  const num3 = Math.floor(Math.random() * 999) + 1
  const dig = Math.floor(Math.random() * 9) + 1

  return `${num1.toString().padStart(2, "0")}.${num2.toString().padStart(3, "0")}.${num3.toString().padStart(3, "0")}-${dig}`
}

export default function GeradorRG() {
  const [rg, setRG] = useState("")

  const handleGenerate = () => {
    setRG(generateRG())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3">

      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de RG</h1>
      <p className="mb-4 text-black/60 text-sm">Aqui vocês pode gerar um número de RG.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <button onClick={handleGenerate} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Gerar RG
      </button>
      {rg && (
        <div className="mt-4">
          <p className="text-xl">{rg}</p>
          <CopyToClipboard text={rg}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar RG</button>
          </CopyToClipboard>
        </div>
      )}
        </div>
    </div>
  )
}

