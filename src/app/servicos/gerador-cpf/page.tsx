"use client"

import { NavbarMenu } from "@/components/navmenu"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

function generateCPF() {
  const num1 = Math.floor(Math.random() * 999) + 1
  const num2 = Math.floor(Math.random() * 999) + 1
  const num3 = Math.floor(Math.random() * 999) + 1
  const dig1 = Math.floor(Math.random() * 9) + 1
  const dig2 = Math.floor(Math.random() * 9) + 1

  return `${num1.toString().padStart(3, "0")}.${num2.toString().padStart(3, "0")}.${num3.toString().padStart(3, "0")}-${dig1}${dig2}`
}

export default function GeradorCPF() {
  const [cpf, setCPF] = useState("")

  const handleGenerate = () => {
    setCPF(generateCPF())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de CPF</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar um número de CPF.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <button onClick={handleGenerate} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Gerar CPF
      </button>
      {cpf && (
        <div className="mt-4">
          <p className="text-xl">{cpf}</p>
          <CopyToClipboard text={cpf}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar CPF</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

