"use client"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function ConverterJSON() {
  const [text, setText] = useState("")
  const [jsonResult, setJsonResult] = useState("")
  const [error, setError] = useState("")

  const handleConvert = () => {
    try {
      // Tenta converter o texto para um objeto JavaScript
      const obj = eval("(" + text + ")")
      // Converte o objeto JavaScript para uma string JSON formatada
      const jsonString = JSON.stringify(obj, null, 2)
      setJsonResult(jsonString)
      setError("")
    } catch ( error ) {
      setError("Erro ao converter para JSON. Verifique se o texto está no formato correto.")
      setJsonResult("")
    }
  }

  return (
      <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Converter dados para o formato JSON</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode converter dados para o formato JSON.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <h3 className="text-lg font-bold mb-2">Digite os dados abaixo:</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite o texto aqui (ex: {nome: 'João', idade: 30})"
        className="w-full h-32 border rounded px-2 py-1 mb-4"
        />
      <button onClick={handleConvert} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
        Converter para JSON
      </button>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {jsonResult && (
          <div>
          <h2 className="text-xl font-bold mb-2">Resultado JSON:</h2>
          <pre className="bg-gray-100 p-4 rounded overflow-x-auto">{jsonResult}</pre>
          <CopyToClipboard text={jsonResult}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar JSON</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

