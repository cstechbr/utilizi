"use client"

import { useState } from "react"
import { IMaskInput } from "react-imask"

export default function CalculadoraPorcentagem() {
  const [valor, setValor] = useState("")
  const [porcentagem, setPorcentagem] = useState("")
  const [resultado, setResultado] = useState("")

  const calcularPorcentagem = () => {
    if (valor && porcentagem) {
      const valorNum = Number.parseFloat(valor.replace(",", "."))
      const porcentagemNum = Number.parseFloat(porcentagem.replace(",", "."))
      const result = (valorNum * porcentagemNum) / 100
      setResultado(`${porcentagemNum}% de ${valorNum} é ${result.toFixed(2)}`)
    } else {
      setResultado("Por favor, preencha todos os campos.")
    }
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Calculadora de Porcentagem</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode calcular a porcentagem de um valor.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <div className="space-y-4">
        <div>
          <label className="block mb-2">Valor:</label>
          <IMaskInput
            mask={Number}
            scale={2}
            thousandsSeparator="."
            radix=","
            value={valor}
            onAccept={(value) => setValor(value)}
            placeholder="100,00"
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block mb-2">Porcentagem:</label>
          <IMaskInput
            mask={Number}
            scale={2}
            radix=","
            value={porcentagem}
            onAccept={(value) => setPorcentagem(value)}
            placeholder="10,00"
            className="border rounded px-2 py-1"
          />
        </div>
        <button onClick={calcularPorcentagem} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Calcular Porcentagem
        </button>
        {resultado && <p className="text-xl font-bold">{resultado}</p>}
      </div>
      </div>
    </div>
  )
}

