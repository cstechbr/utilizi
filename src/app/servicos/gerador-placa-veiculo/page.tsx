"use client"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"


function gerarPlacaVeiculo() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const numeros = "0123456789"

  let placa = ""
  for (let i = 0; i < 3; i++) {
    placa += letras[Math.floor(Math.random() * letras.length)]
  }
  placa += "-"
  for (let i = 0; i < 4; i++) {
    placa += numeros[Math.floor(Math.random() * numeros.length)]
  }

  return placa
}

export default function GeradorPlacaVeiculo() {
  const [placa, setPlaca] = useState("")

  const handleGerar = () => {
    setPlaca(gerarPlacaVeiculo())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de Placa de Veículo</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar uma placa de veículo.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
        <h4 className="text-2xl font-bold mb-4">Placa de Veículo</h4>
      <button onClick={handleGerar} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
        Gerar Placa de Veículo
      </button>
      {placa && (
        <div>
          <h2 className="text-xl font-bold mb-2">Placa de Veículo gerada:</h2>
          <p className="text-2xl">{placa}</p>
          <CopyToClipboard text={placa}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar Placa de Veículo</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

