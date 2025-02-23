"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function OrdenadorAlfabetico() {
  const [texto, setTexto] = useState("")
  const [resultado, setResultado] = useState("")
  const [ordem, setOrdem] = useState("asc")
  const [ignorarAcentos, setIgnorarAcentos] = useState(true)
  const [separador, setSeparador] = useState("\n")

  const ordenar = () => {
    const itens = texto.split(separador).filter((item) => item.trim() !== "")

    const compararStrings = (a: string, b: string) => {
      if (ignorarAcentos) {
        a = a.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        b = b.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      }
      return ordem === "asc" ? a.localeCompare(b) : b.localeCompare(a)
    }

    const itensOrdenados = itens.sort(compararStrings)
    setResultado(itensOrdenados.join(separador))
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3">

      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Ordenador Alfabético</h1>
      <p className="mb-4 text-black/60 text-sm">Aqui vocês pode ordenar um texto.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardContent className="space-y-4 pt-4">
          <div>
            <Label htmlFor="texto">Texto para ordenar:</Label>
            <h5 className="text-xs text-gray-500 italic mb-1">separe os itens por vírgula</h5>
            <Textarea
              id="texto"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite ou cole o texto aqui"
              className="min-h-[200px]"
            />
          </div>

          {/* <div className="space-y-2">
            <Label>Separador:</Label>
            <RadioGroup value={separador} onValueChange={setSeparador} className="flex ">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="\n" id="quebra-linha" />
                <Label htmlFor="quebra-linha">Quebra de linha</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="," id="virgula" />
                <Label htmlFor="virgula">Vírgula</Label>
              </div>
            </RadioGroup>
          </div> */}

          <div className="space-y-2">
            <Label>Ordem:</Label>
            <RadioGroup value={ordem} onValueChange={setOrdem} className="flex">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="asc" id="asc" />
                <Label htmlFor="asc">Crescente (A-Z)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="desc" id="desc" />
                <Label htmlFor="desc">Decrescente (Z-A)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="ignorarAcentos"
              checked={ignorarAcentos}
              onCheckedChange={(checked) => setIgnorarAcentos(checked as boolean)}
            />
            <Label htmlFor="ignorarAcentos">Ignorar acentos</Label>
          </div>

          <Button onClick={ordenar} className="w-full">
            Ordenar
          </Button>

          {resultado && (
            <div className="space-y-2">
              <Label>Resultado:</Label>
              <Textarea value={resultado} readOnly className="min-h-[200px]" />
              <CopyToClipboard text={resultado}>
                <Button variant="secondary" className="w-full bg-green-600 hover:bg-green-800 text-white">
                  Copiar Resultado
                </Button>
              </CopyToClipboard>
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

