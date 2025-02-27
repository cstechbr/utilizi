"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Copy } from "lucide-react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function RemoverAcentos() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const removeAccents = (str: string) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  }

  const handleRemoveAccents = () => {
    setOutput(removeAccents(input))
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
        <h1 className="text-3xl font-bold text-green-800 mb-1">Remover Acentos</h1>
        <p className="mb-4 text-green-700">Aqui você pode remover acentos de um texto.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Remover Acentos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea placeholder="Digite o texto com acentos" value={input} onChange={(e) => setInput(e.target.value)} />

          <Button onClick={handleRemoveAccents}>Remover Acentos</Button>
          {output && <div>
          <Textarea value={output} readOnly placeholder="Texto sem acentos" />
          <CopyToClipboard text={output}>
            <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2">Copiar Texto <Copy size={14} /></button>
          </CopyToClipboard>
          </div>}
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

