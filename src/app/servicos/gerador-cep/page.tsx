"use client"

import { useState, useEffect } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

interface Estado {
  id: number
  sigla: string
  nome: string
}

interface Cidade {
  id: number
  nome: string
}

interface CEP {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
}

export default function GeradorCEP() {
  const [estados, setEstados] = useState<Estado[]>([])
  const [cidades, setCidades] = useState<Cidade[]>([])
  const [estadoSelecionado, setEstadoSelecionado] = useState("")
  const [cidadeSelecionada, setCidadeSelecionada] = useState("")
  const [cepGerado, setCepGerado] = useState<CEP | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const carregarEstados = async () => {
      try {
        const response = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
        const data = await response.json()
        const estadosOrdenados = data.sort((a: Estado, b: Estado) => a.nome.localeCompare(b.nome))
        setEstados(estadosOrdenados)
      } catch (error) {
        toast.error('Erro ao carregar estados', {
          description: 'Por favor, recarregue a página e tente novamente.'
        })
      }
    }
    carregarEstados()
  }, [toast])

  useEffect(() => {
    const carregarCidades = async () => {
      if (!estadoSelecionado) return

      try {
        const response = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado}/municipios`,
        )
        const data = await response.json()
        const cidadesOrdenadas = data.sort((a: Cidade, b: Cidade) => a.nome.localeCompare(b.nome))
        setCidades(cidadesOrdenadas)
      } catch (error) {
        toast.error('Erro ao carregar cidades', {
          description: 'Por favor, tente novamente.'
        })
      }
    }
    carregarCidades()
  }, [estadoSelecionado, toast])

  const buscarCEP = async () => {
    if (!estadoSelecionado || !cidadeSelecionada) {
      toast.error('Campos obrigatórios', {
        description: 'Por favor, selecione um estado e uma cidade.'
      })
      return
    }

    setLoading(true)
    try {
      const estado = estados.find((e) => e.id.toString() === estadoSelecionado)
      const response = await fetch(`https://viacep.com.br/ws/${estado?.sigla}/${cidadeSelecionada}/json/`)
      const data = await response.json()

      if (Array.isArray(data) && data.length > 0) {
        setCepGerado(data[0])
        toast.success('CEP encontrado!', {
          description: 'O primeiro CEP disponível foi selecionado.'
        })
      } else {
        toast.error('CEP não encontrado', {
          description: 'Não foi possível encontrar um CEP para esta localidade.'
        })
      }
    } catch (error) {
      toast.error('Erro ao buscar CEP', {
        description: 'Ocorreu um erro ao buscar o CEP. Por favor, tente novamente.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Gerador de CEP</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select
                value={estadoSelecionado}
                onValueChange={(value) => {
                  setEstadoSelecionado(value)
                  setCidadeSelecionada("")
                  setCepGerado(null)
                }}
              >
                <SelectTrigger id="estado">
                  <SelectValue placeholder="Selecione um estado" />
                </SelectTrigger>
                <SelectContent>
                  {estados.map((estado) => (
                    <SelectItem key={estado.id} value={estado.id.toString()}>
                      {estado.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cidade">Cidade</Label>
              <Select value={cidadeSelecionada} onValueChange={setCidadeSelecionada} disabled={!estadoSelecionado}>
                <SelectTrigger id="cidade">
                  <SelectValue placeholder="Selecione uma cidade" />
                </SelectTrigger>
                <SelectContent>
                  {cidades.map((cidade) => (
                    <SelectItem key={cidade.id} value={cidade.nome}>
                      {cidade.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={buscarCEP}
              disabled={loading || !estadoSelecionado || !cidadeSelecionada}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Buscando...
                </>
              ) : (
                "Buscar CEP"
              )}
            </Button>
          </div>

          {cepGerado && (
            <div className="mt-6 space-y-3 border rounded-lg p-4">
              {Object.entries(cepGerado).map(([key, value]) => {
                if (!value) return null
                return (
                  <div key={key} className="flex items-center justify-between">
                    <span className="font-medium capitalize">{key === "uf" ? "Estado" : key}:</span>
                    <div className="flex items-center gap-2">
                      <span>{value}</span>
                      <CopyToClipboard 
                        text={value}
                        onCopy={() => toast.success('Copiado!', {
                          description: `${key.charAt(0).toUpperCase() + key.slice(1)} copiado para a área de transferência.`
                        })}
                      >
                        <Button variant="outline" size="sm">
                          Copiar
                        </Button>
                      </CopyToClipboard>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

