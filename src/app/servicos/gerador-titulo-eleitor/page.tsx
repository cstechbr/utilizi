"use client"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

function gerarTituloEleitor() {
  const inscricao = Math.floor(Math.random() * 1000000000)
    .toString()
    .padStart(9, "0")
  const uf = Math.floor(Math.random() * 28) + 1

  let soma = 0
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(inscricao[i]) * (10 - i)
  }
  let dv1 = soma % 11
  if (dv1 === 10) dv1 = 0

  soma = dv1 * 2
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(inscricao[i]) * (9 - i)
  }
  let dv2 = soma % 11
  if (dv2 === 10) dv2 = 0

  return `${inscricao}${uf.toString().padStart(2, "0")}${dv1}${dv2}`
}

export default function GeradorTituloEleitor() {
  const [titulo, setTitulo] = useState("")

  const handleGerar = () => {
    setTitulo(gerarTituloEleitor())
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de Título de Eleitor</h1>
      <p className="mb-4 text-black/60">Utilize para gerar títulos de eleitor</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <button onClick={handleGerar} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
        Gerar Título de Eleitor
      </button>
      {titulo && (
        <div>
          <h2 className="text-xl font-bold mb-2">Título de Eleitor gerado:</h2>
          <p className="text-2xl">{titulo}</p>
          <CopyToClipboard text={titulo}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar Título de Eleitor</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

