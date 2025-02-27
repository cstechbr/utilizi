"use client"

import { useState } from "react"

export default function ValidadorRG() {
  const [rg, setRG] = useState('')
  const [resultado, setResultado] = useState('')

  const validarRG = () => {
    // Remover pontos e traços
    const rgLimpo = rg.replace(/[.-]/g, "")

    if (rgLimpo.length !== 9) {
      setResultado("RG inválido")
      return
    }

    const digitos = rgLimpo.split("").map(Number)
    const dv = digitos.pop()

    let soma = 0
    for (let i = 0; i < 8; i++) {
      soma += digitos[i] * (2 + i)
    }

    const resto = soma % 11
    const dvCalculado = 11 - resto
    const dvFinal = dvCalculado === 11 ? 0 : dvCalculado

    if (dvFinal === dv) {
      setResultado("RG válido")
    } else {
      setResultado("RG inválido")
    }
  }

  return (
      <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Validador de RG</h1>
      <p className="mb-4 text-black/60">Verifique se um RG é verdadeiro ou falso de acordo com as regras do örgão SSP-SP.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <p className="mb-4">
        Digite um RG e clique em Validar RG para verificar se ele é verdadeiro ou falso de acordo com as regras do
        órgão SSP-SP.
      </p>
      <div className="space-y-4">
        <input
          type="text"
          value={rg}
          onChange={(e) => setRG(e.target.value)}
          placeholder="Digite o RG"
          className="border rounded px-2 py-1 w-full"
        />
        <button onClick={validarRG} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Validar RG
        </button>
        {resultado && (
          <p className={`text-xl font-bold ${resultado === "RG válido" ? "text-green-500" : "text-red-500"}`}>
            {resultado}
          </p>
        )}
      </div>
      </div>
    </div>
  )
}

