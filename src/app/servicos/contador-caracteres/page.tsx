"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function ContadorCaracteres() {
  const [texto, setTexto] = useState("")

  const contagens = {
    caracteres: texto.length,
    caracteresSemEspacos: texto.replace(/\s/g, "").length,
    palavras: texto.trim() ? texto.trim().split(/\s+/).length : 0,
    espacos: texto.split(" ").length - 1,
    linhas: texto ? texto.split("\n").length : 0,
    vogais: (texto.match(/[aeiouáàâãéèêíìîóòôõúùûü]/gi) || []).length,
    numeros: (texto.match(/\d/g) || []).length,
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Contador de Caracteres</h1>
      <p className="mb-4 text-black/60">Aqui você pode contar o número de caracteres, palavras, espaços, linhas, vogais e números em um texto.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          {/* <CardTitle>Contador de Caracteres</CardTitle> */}
        </CardHeader>
        <CardContent className="space-y-4">
            <h5>Digite ou cole seu texto aqui:</h5>
          <Textarea
            placeholder="Digite ou cole seu texto aqui..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className="min-h-[200px]"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(contagens).map(([chave, valor]) => (
              <div key={chave} className="flex justify-between p-2 bg-muted rounded">
                <span className="font-medium capitalize">
                  {chave.replace(/([A-Z])/g, " $1").trim()}:
                </span>
                <span>{valor}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}