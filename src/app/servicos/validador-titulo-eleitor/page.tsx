"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, X, Copy, AlertCircle, FileCheck } from "lucide-react"

export default function ValidadorTituloEleitor() {
  const [titulo, setTitulo] = useState("")
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(null)
  const [copiado, setCopiado] = useState(false)

  const formatarTitulo = (valor: string) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, "")

    // Aplica a máscara XXXX.XXXX.XXXX
    return apenasNumeros
      .replace(/(\d{4})(\d)/, "$1.$2")
      .replace(/(\d{4})(\d)/, "$1.$2")
      .substring(0, 14)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarTitulo(e.target.value)
    setTitulo(valorFormatado)
  }

  const validarTitulo = () => {
    const tituloLimpo = titulo.replace(/[^\d]/g, "")

    if (tituloLimpo.length !== 12) {
      setResultado("inválido")
      return
    }

    // Validação do primeiro dígito verificador
    let soma = 0
    for (let i = 0; i < 8; i++) {
      soma += Number.parseInt(tituloLimpo[i]) * (9 - i)
    }
    let dv1 = soma % 11
    if (dv1 === 10) dv1 = 0
    if (dv1 !== Number.parseInt(tituloLimpo[10])) {
      setResultado("inválido")
      return
    }

    // Validação do segundo dígito verificador
    soma = 0
    for (let i = 8; i < 11; i++) {
      soma += Number.parseInt(tituloLimpo[i]) * (12 - i)
    }
    let dv2 = soma % 11
    if (dv2 === 10) dv2 = 0
    if (dv2 !== Number.parseInt(tituloLimpo[11])) {
      setResultado("inválido")
      return
    }

    setResultado("válido")
  }

  const copiarTitulo = () => {
    navigator.clipboard.writeText(titulo)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  const limparCampo = () => {
    setTitulo("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-gradient-to-r from-green-100 to-green-200 px-4">
        <h1 className="text-4xl font-bold mb-2 text-green-800">Validador de Título de Eleitor</h1>
        <p className="text-green-700 text-center">
          Verifique a validade de qualquer título de eleitor com formatação automática
        </p>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle>Validar Título de Eleitor</CardTitle>
                <CardDescription>
                  Digite o número do título para verificar se é válido. A formatação será aplicada automaticamente.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={titulo}
                onChange={handleChange}
                placeholder="0000.0000.0000"
                className="text-lg py-6"
                maxLength={14}
              />
              {titulo && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={validarTitulo} className="flex-1" disabled={titulo.length !== 14}>
                Validar Título
              </Button>
              <Button
                variant="outline"
                onClick={copiarTitulo}
                disabled={!titulo}
                className={copiado ? "bg-green-50" : ""}
              >
                {copiado ? <Check size={20} /> : <Copy size={20} />}
              </Button>
            </div>

            {resultado && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-lg flex items-center gap-2 ${
                  resultado === "válido"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {resultado === "válido" ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="font-medium">Título de eleitor {resultado === "válido" ? "válido" : "inválido"}</span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se o título de eleitor segue as regras do TSE
                (Tribunal Superior Eleitoral), incluindo o cálculo dos dígitos verificadores.
              </p>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o número segue as regras matemáticas do
                título de eleitor. Não consulta bases de dados oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

