"use client"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function GeradorNumerosAleatorios() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [quantidade, setQuantidade] = useState(1)
  const [numerosGerados, setNumerosGerados] = useState<number[]>([])

  const gerarNumeros = () => {
    const novosNumeros = []
    for (let i = 0; i < quantidade; i++) {
      novosNumeros.push(Math.floor(Math.random() * (max - min + 1)) + min)
    }
    setNumerosGerados(novosNumeros)
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de Números Aleatórios</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar um conjunto de números aleatórios.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <div className="space-y-4">
        <div>
          <label className="block mb-2">Valor mínimo:</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number.parseInt(e.target.value))}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block mb-2">Valor máximo:</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number.parseInt(e.target.value))}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block mb-2">Quantidade de números:</label>
          <input
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(Number.parseInt(e.target.value))}
            className="border rounded px-2 py-1"
            min="1"
          />
        </div>
        <button onClick={gerarNumeros} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Gerar Números
        </button>
        {numerosGerados.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-2">Números gerados:</h2>
            <p className="text-2xl">{numerosGerados.join(", ")}</p>
            <CopyToClipboard text={numerosGerados.join(", ")}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar Números</button>
            </CopyToClipboard>
          </div>
        )}
      </div>
      </div>
    </div>
  )
}

