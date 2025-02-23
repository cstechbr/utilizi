"use client"

import { NavbarMenu } from "@/components/navmenu"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

function generateCNPJ() {
  const num1 = Math.floor(Math.random() * 99) + 1
  const num2 = Math.floor(Math.random() * 999) + 1
  const num3 = Math.floor(Math.random() * 999) + 1
  const num4 = Math.floor(Math.random() * 99) + 1
  const dig1 = Math.floor(Math.random() * 9) + 1
  const dig2 = Math.floor(Math.random() * 9) + 1

  return `${num1.toString().padStart(2, "0")}.${num2.toString().padStart(3, "0")}.${num3.toString().padStart(3, "0")}/${num4.toString().padStart(4, "0")}-${dig1}${dig2}`
}

export default function GeradorCNPJ() {
  const [cnpj, setCNPJ] = useState("")

  const handleGenerate = () => {
    setCNPJ(generateCNPJ())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de CNPJ</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar um número de CNPJ.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <button onClick={handleGenerate} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Gerar CNPJ
      </button>
      {cnpj && (
        <div className="mt-4">
          <p className="text-xl">{cnpj}</p>
          <CopyToClipboard text={cnpj}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar CNPJ</button>
          </CopyToClipboard>
        </div>
      )}
        </div>
    </div>
  )
}

