"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, X, Copy, AlertCircle, FileText } from "lucide-react"

export default function ValidadorRG() {
  const [rg, setRG] = useState("")
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(null)
  const [copiado, setCopiado] = useState(false)

  const formatarRG = (valor: string) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, "")

    // Aplica a máscara XX.XXX.XXX-X
    return apenasNumeros
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1})$/, "$1-$2")
      .substring(0, 12)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarRG(e.target.value)
    setRG(valorFormatado)
  }

  const validarRG = () => {
    const rgLimpo = rg.replace(/[^\d]/g, "")

    if (rgLimpo.length !== 9) {
      setResultado("inválido")
      return
    }

    const digitos = rgLimpo.split("").map(Number)
    const dv = digitos.pop()

    let soma = 0
    for (let i = 0; i < 8; i++) {
      soma += digitos[i] * (2 + i)
    }

    const resto = soma % 11
    const dvCalculado = 11 - resto
    const dvFinal = dvCalculado === 11 ? 0 : dvCalculado

    setResultado(dvFinal === dv ? "válido" : "inválido")
  }

  const copiarRG = () => {
    navigator.clipboard.writeText(rg)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  const limparCampo = () => {
    setRG("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-gradient-to-r from-green-100 to-green-200 px-4">
        <h1 className="text-4xl font-bold mb-2 text-green-800">Validador de RG</h1>
        <p className="text-green-700 text-center">Verifique a validade de qualquer RG com formatação automática</p>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle>Validar RG</CardTitle>
                <CardDescription>
                  Digite o RG para verificar se é válido. A formatação será aplicada automaticamente.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={rg}
                onChange={handleChange}
                placeholder="00.000.000-0"
                className="text-lg py-6"
                maxLength={12}
              />
              {rg && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={validarRG} className="flex-1" disabled={rg.length !== 12}>
                Validar RG
              </Button>
              <Button variant="outline" onClick={copiarRG} disabled={!rg} className={copiado ? "bg-green-50" : ""}>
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
                <span className="font-medium">RG {resultado === "válido" ? "válido" : "inválido"}</span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se o RG segue as regras da SSP (Secretaria de
                Segurança Pública), incluindo o cálculo do dígito verificador.
              </p>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o número segue as regras matemáticas do
                RG. Não consulta bases de dados oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

