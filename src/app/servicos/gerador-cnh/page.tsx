"use client"
import {CopyToClipboard} from "react-copy-to-clipboard"
import { useState } from "react"

function gerarCNH() {
  const base = Math.floor(Math.random() * 100000000)
    .toString()
    .padStart(9, "0")

  let soma = 0
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(base[i]) * (i + 2)
  }

  const dv1 = soma % 11
  const digito1 = dv1 <= 9 ? dv1 : 0

  soma = 0
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(base[i]) * (9 - i)
  }
  soma += digito1 * 2

  const dv2 = soma % 11
  const digito2 = dv2 <= 9 ? dv2 : 0

  return `${base}${digito1}${digito2}`
}

export default function GeradorCNH() {
  const [cnh, setCNH] = useState("")

  const handleGerar = () => {
    setCNH(gerarCNH())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de CNH</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar um CNH.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <button onClick={handleGerar} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
        Gerar CNH
      </button>
      {cnh && (
        <div>
          <h2 className="text-xl font-bold mb-2">CNH gerada:</h2>
          <p className="text-2xl">{cnh}</p>
          <CopyToClipboard text={cnh}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar CNH</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

