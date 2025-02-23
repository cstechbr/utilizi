"use client"

import { useState, useEffect } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface Estado {
  id: string
  nome: string
}

interface Cidade {
  id: string
  nome: string
}

interface CEP {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  ibge: string
  gia: string
  ddd: string
  siafi: string
}

export default function GeradorCEP() {
  const [estados, setEstados] = useState<Estado[]>([])
  const [cidades, setCidades] = useState<Cidade[]>([])
  const [estadoSelecionado, setEstadoSelecionado] = useState("")
  const [cidadeSelecionada, setCidadeSelecionada] = useState("")
  const [cepGerado, setCepGerado] = useState<CEP | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
      .then((response) => response.json())
      .then((data) => {
        const estadosOrdenados = data.sort((a: Estado, b: Estado) => a.nome.localeCompare(b.nome))
        setEstados(estadosOrdenados)
      })
      .catch((error) => {
        console.error("Erro ao carregar estados:", error)
        setError("Erro ao carregar estados. Por favor, recarregue a página.")
      })
  }, [])

  useEffect(() => {
    if (estadoSelecionado) {
      fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado}/municipios`)
        .then((response) => response.json())
        .then((data) => {
          const cidadesOrdenadas = data.sort((a: Cidade, b: Cidade) => a.nome.localeCompare(b.nome))
          setCidades(cidadesOrdenadas)
        })
        .catch((error) => {
          console.error("Erro ao carregar cidades:", error)
          setError("Erro ao carregar cidades. Por favor, tente novamente.")
        })
    } else {
      setCidades([])
    }
  }, [estadoSelecionado])

  const buscarCEP = async () => {
    if (estadoSelecionado && cidadeSelecionada) {
      setLoading(true)
      setError("")
      try {
        const response = await fetch(`https://viacep.com.br/ws/${estadoSelecionado}/${cidadeSelecionada}/json/`)
        const data = await response.json()
        if (Array.isArray(data) && data.length > 0) {
          const cepAleatorio = data[Math.floor(Math.random() * data.length)]
          setCepGerado(cepAleatorio)
        } else {
          setError("Não foi possível encontrar um CEP para esta localidade.")
        }
      } catch (error) {
        console.error("Erro ao buscar CEP:", error)
        setError("Ocorreu um erro ao buscar o CEP. Por favor, tente novamente.")
      } finally {
        setLoading(false)
      }
    } else {
      setError("Por favor, selecione um estado e uma cidade.")
    }
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Gerador de CEP</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="estado">Estado:</Label>
            <Select
              value={estadoSelecionado}
              onValueChange={(value) => {
                setEstadoSelecionado(value)
                setCidadeSelecionada("")
              }}
            >
              <SelectTrigger id="estado">
                <SelectValue placeholder="Selecione um estado" />
              </SelectTrigger>
              <SelectContent>
                {estados.map((estado) => (
                  <SelectItem key={estado.id} value={estado.id}>
                    {estado.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="cidade">Cidade:</Label>
            <Select
              value={cidadeSelecionada}
              onValueChange={(value) => setCidadeSelecionada(value)}
              disabled={!estadoSelecionado}
            >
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
          <Button onClick={buscarCEP} disabled={loading}>
            {loading ? "Buscando..." : "Buscar CEP"}
          </Button>
          {error && <p className="text-red-500">{error}</p>}
          {cepGerado && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold">CEP:</span>
                <div className="flex items-center">
                  <span className="mr-2">{cepGerado.cep}</span>
                  <CopyToClipboard text={cepGerado.cep}>
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold">Endereço:</span>
                <div className="flex items-center">
                  <span className="mr-2">{cepGerado.logradouro}</span>
                  <CopyToClipboard text={cepGerado.logradouro}>
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold">Bairro:</span>
                <div className="flex items-center">
                  <span className="mr-2">{cepGerado.bairro}</span>
                  <CopyToClipboard text={cepGerado.bairro}>
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold">Cidade:</span>
                <div className="flex items-center">
                  <span className="mr-2">{cepGerado.localidade}</span>
                  <CopyToClipboard text={cepGerado.localidade}>
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold">Estado:</span>
                <div className="flex items-center">
                  <span className="mr-2">{cepGerado.uf}</span>
                  <CopyToClipboard text={cepGerado.uf}>
                    <Button variant="outline" size="sm">
                      Copiar
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

