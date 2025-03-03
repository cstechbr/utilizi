"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, X, Copy, AlertCircle, Car } from "lucide-react"

export default function ValidadorCNH() {
  const [cnh, setCNH] = useState("")
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(null)
  const [copiado, setCopiado] = useState(false)

  const formatarCNH = (valor: string) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, "")

    // Limita a 11 dígitos
    return apenasNumeros.substring(0, 11)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarCNH(e.target.value)
    setCNH(valorFormatado)
  }

  const validarCNH = () => {
    const cnhLimpo = cnh.replace(/[^\d]/g, "")

    if (cnhLimpo.length !== 11 || /^(\d)\1{10}$/.test(cnhLimpo)) {
      setResultado("inválido")
      return
    }

    let soma1 = 0
    let soma2 = 0
    let peso1 = 9
    let peso2 = 1

    for (let i = 0; i < 9; i++) {
      soma1 += Number.parseInt(cnhLimpo.charAt(i)) * peso1--
      soma2 += Number.parseInt(cnhLimpo.charAt(i)) * peso2++
    }

    let dv1 = soma1 % 11
    dv1 = dv1 > 9 ? 0 : dv1

    soma2 = (soma2 % 11) * 10

    let dv2 = soma2 % 11
    dv2 = dv2 > 9 ? 0 : dv2

    if (dv1 === Number.parseInt(cnhLimpo.charAt(9)) && dv2 === Number.parseInt(cnhLimpo.charAt(10))) {
      setResultado("válido")
    } else {
      setResultado("inválido")
    }
  }

  const copiarCNH = () => {
    navigator.clipboard.writeText(cnh)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  const limparCampo = () => {
    setCNH("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-gradient-to-r from-green-100 to-green-200 px-4">
        <h1 className="text-4xl font-bold mb-2 text-green-800">Validador de CNH</h1>
        <p className="text-green-700 text-center">
          Verifique a validade de qualquer CNH (Carteira Nacional de Habilitação)
        </p>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Car className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle>Validar CNH</CardTitle>
                <CardDescription>Digite o número da CNH para verificar se é válido.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={cnh}
                onChange={handleChange}
                placeholder="00000000000"
                className="text-lg py-6"
                maxLength={11}
              />
              {cnh && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <Button onClick={validarCNH} className="flex-1" disabled={cnh.length !== 11}>
                Validar CNH
              </Button>
              <Button variant="outline" onClick={copiarCNH} disabled={!cnh} className={copiado ? "bg-green-50" : ""}>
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
                <span className="font-medium">CNH {resultado === "válido" ? "válida" : "inválida"}</span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se o número da CNH segue as regras do DENATRAN,
                incluindo o cálculo dos dígitos verificadores.
              </p>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o número segue as regras matemáticas da
                CNH. Não consulta bases de dados oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

