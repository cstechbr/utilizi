"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, X, Copy, AlertCircle, Building2 } from "lucide-react"

export default function ValidadorCNPJ() {
  const [cnpj, setCNPJ] = useState("")
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(null)
  const [copiado, setCopiado] = useState(false)

  const formatarCNPJ = (valor: string) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, "")

    // Aplica a máscara
    return apenasNumeros
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2")
      .substring(0, 18)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarCNPJ(e.target.value)
    setCNPJ(valorFormatado)
  }

  const validarCNPJ = () => {
    const cnpjLimpo = cnpj.replace(/[^\d]/g, "")

    if (cnpjLimpo.length !== 14 || /^(\d)\1{13}$/.test(cnpjLimpo)) {
      setResultado("inválido")
      return
    }

    // Validação do primeiro dígito
    let soma = 0
    let peso = 2
    for (let i = 11; i >= 0; i--) {
      soma += Number.parseInt(cnpjLimpo.charAt(i)) * peso
      peso = peso === 9 ? 2 : peso + 1
    }
    let digito = soma % 11 < 2 ? 0 : 11 - (soma % 11)
    if (digito !== Number.parseInt(cnpjLimpo.charAt(12))) {
      setResultado("inválido")
      return
    }

    // Validação do segundo dígito
    soma = 0
    peso = 2
    for (let i = 12; i >= 0; i--) {
      soma += Number.parseInt(cnpjLimpo.charAt(i)) * peso
      peso = peso === 9 ? 2 : peso + 1
    }
    digito = soma % 11 < 2 ? 0 : 11 - (soma % 11)
    if (digito !== Number.parseInt(cnpjLimpo.charAt(13))) {
      setResultado("inválido")
    } else {
      setResultado("válido")
    }
  }

  const copiarCNPJ = () => {
    navigator.clipboard.writeText(cnpj)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  const limparCampo = () => {
    setCNPJ("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-gradient-to-r from-green-100 to-green-200 px-4">
        <h1 className="text-4xl font-bold mb-2 text-green-800">Validador de CNPJ</h1>
        <p className="text-green-700 text-center">Verifique a validade de qualquer CNPJ com formatação automática</p>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle>Validar CNPJ</CardTitle>
                <CardDescription>
                  Digite o CNPJ para verificar se é válido. A formatação será aplicada automaticamente.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={cnpj}
                onChange={handleChange}
                placeholder="00.000.000/0000-00"
                className="text-lg py-6"
                maxLength={18}
              />
              {cnpj && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={validarCNPJ} className="flex-1" disabled={cnpj.length !== 18}>
                Validar CNPJ
              </Button>
              <Button variant="outline" onClick={copiarCNPJ} disabled={!cnpj} className={copiado ? "bg-green-50" : ""}>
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
                <span className="font-medium">CNPJ {resultado === "válido" ? "válido" : "inválido"}</span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se o CNPJ segue as regras da Receita Federal,
                incluindo o cálculo dos dígitos verificadores.
              </p>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o número segue as regras matemáticas do
                CNPJ. Não consulta bases de dados oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

