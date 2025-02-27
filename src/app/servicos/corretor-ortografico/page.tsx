"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { toast } from 'sonner'

interface Correction {
  message: string
  offset: number
  length: number
  replacements: { value: string }[]
  context: {
    text: string
    offset: number
    length: number
  }
}

export default function CorretorOrtografico() {
  const [texto, setTexto] = useState("")
  const [corrigindo, setCorrigindo] = useState(false)
  const [correcoes, setCorrecoes] = useState<Correction[]>([])

  const verificarTexto = async () => {
    if (!texto) {
        toast.error('Texto vazio', {
            description: 'Por favor, insira um texto para verificar.'
          })
      return
    }

    if (texto.length > 30000) {
        toast.error('Texto muito longo', {
            description: 'O texto não pode ter mais de 30.000 caracteres.'
          })
      return
    }

    setCorrigindo(true)
    try {
      const response = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          text: texto,
          language: "pt-BR",
          enabledOnly: "false",
        }),
      })

      const data = await response.json()
      setCorrecoes(data.matches)

      if (data.matches.length === 0) {
        toast.success('Verificação concluída', {
            description: 'Nenhum erro encontrado no texto!'
          })
      }
    } catch (error) {
        toast.error('Erro na verificação', {
            description: 'Ocorreu um erro ao verificar o texto. Por favor, tente novamente.'
          })
    } finally {
      setCorrigindo(false)
    }
  }

  const aplicarCorrecao = (offset: number, length: number, replacement: string) => {
    const novoTexto = texto.substring(0, offset) + replacement + texto.substring(offset + length)
    setTexto(novoTexto)

    // Remove a correção aplicada
    setCorrecoes(correcoes.filter((c) => c.offset !== offset))
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Corretor Ortográfico</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode verificar e corrigir erros ortográficos em um texto.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          {/* <CardTitle>Corretor Ortográfico</CardTitle> */}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Português do Brasil</span>
            <span>{texto.length} / 30000 caracteres</span>
          </div>

          <Textarea
            placeholder="Cole seu texto aqui..."
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value)
              setCorrecoes([])
            }}
            className="min-h-[200px]"
          />

          <Button onClick={verificarTexto} disabled={corrigindo || !texto} className="w-full">
            {corrigindo ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verificando...
              </>
            ) : (
              "Verificar Texto"
            )}
          </Button>

          {correcoes.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="font-medium">Sugestões de correção:</h3>
              {correcoes.map((correcao, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-2">
                  <p className="text-sm text-muted-foreground">{correcao.message}</p>
                  <div className="p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Contexto: </span>
                    {correcao.context.text}
                  </div>
                  {correcao.replacements.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {correcao.replacements.slice(0, 3).map((replacement, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          onClick={() => aplicarCorrecao(correcao.offset, correcao.length, replacement.value)}
                        >
                          {replacement.value}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

