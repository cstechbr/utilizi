"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export default function TradutorBinario() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [mode, setMode] = useState("encode")

  const handleConvert = () => {
    if (mode === "encode") {
      setOutput(
        input
          .split("")
          .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
          .join(" "),
      )
    } else {
      setOutput(
        input
          .split(" ")
          .map((bin) => String.fromCharCode(Number.parseInt(bin, 2)))
          .join(""),
      )
    }
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">
    <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-800 mb-1">Tradutor de Código Binário</h1>
      <p className="mb-4 text-green-700">Aqui você pode codificar ou decodificar um texto em código binário.</p>
    </div>
    <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Escolha o modo:</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup value={mode} onValueChange={setMode} className="flex">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="encode" id="encode" />
              <Label htmlFor="encode">Codificar</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="decode" id="decode" />
              <Label htmlFor="decode">Decodificar</Label>
            </div>
          </RadioGroup>

          <Textarea
            placeholder={
              mode === "encode" ? "Digite o texto para codificar" : "Digite o código binário para decodificar"
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <Button onClick={handleConvert}>Converter</Button>

          {output && <Textarea value={output} readOnly placeholder="Resultado" />}
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

