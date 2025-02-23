"use client"

import { NavbarMenu } from "@/components/navmenu"
import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function LoremIpsum() {
  const [lines, setLines] = useState(1)
  const [text, setText] = useState("")

  const generateLorem = () => {
    const loremText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. `
    setText(loremText.repeat(lines))
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3">

      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador texto de Lorem Ipsum</h1>
      <p className="mb-4 text-black/60 text-sm">Aqui vocês pode gerar um texto de Lorem Ipsum.</p>
      </div>
      <div className="container mx-auto px-6 py-8">

      <div className="mb-4">
        <label htmlFor="lines" className="block mb-2">
          Número de linhas:
        </label>
        <input
          type="number"
          id="lines"
          value={lines}
          onChange={(e) => setLines(Number(e.target.value))}
          className="border rounded px-2 py-1"
          min="1"
        />
      </div>
      <button onClick={generateLorem} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Gerar Lorem Ipsum
      </button>
      {text && (
        <div className="mt-4">
          <textarea value={text} readOnly className="w-full h-40 p-2 border rounded" />
          <CopyToClipboard text={text}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Copiar Texto</button>
          </CopyToClipboard>
        </div>
      )}
      </div>
    </div>
  )
}

