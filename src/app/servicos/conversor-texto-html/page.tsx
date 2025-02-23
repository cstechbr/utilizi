"use client"

import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function ConversorTextoHTML() {
  const [texto, setTexto] = useState("")
  const [html, setHtml] = useState("")

  const converterParaHTML = () => {
    const htmlConvertido = texto
      .split("\n\n")
      .map((paragrafo) => `<p>${paragrafo}</p>`)
      .join("\n")
    setHtml(htmlConvertido)
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-4">Conversor de Texto para HTML</h1>
      <div className="space-y-4">
        <div>
          <label htmlFor="texto" className="block mb-2">
            Texto:
          </label>
          <textarea
            id="texto"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className="w-full h-40 border rounded px-2 py-1"
            placeholder="Digite seu texto aqui..."
          />
        </div>
        <button onClick={converterParaHTML} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Converter para HTML
        </button>
        {html && (
          <div>
            <h2 className="text-xl font-bold mb-2">HTML Gerado:</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-x-auto">{html}</pre>
            <CopyToClipboard text={html}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar HTML</button>
            </CopyToClipboard>
          </div>
        )}
      </div>
    </div>
  )
}

