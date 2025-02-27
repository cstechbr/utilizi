"use client"
import { useState } from "react"

export default function ValidadorCPF() {
  const [cpf, setCPF] = useState('')
  const [resultado, setResultado] = useState('')

  const validarCPF = () => {
    const cpfLimpo = cpf.replace(/[^\d]/g, '')

    if (cpfLimpo.length !== 11 || /^(\d)\1{10}$/.test(cpfLimpo)) {
      setResultado("CPF inválido")
      return
    }

    let soma = 0
    let resto

    for (let i = 1; i <= 9; i++) {
      soma = soma + Number.parseInt(cpfLimpo.substring(i - 1, i)) * (11 - i)
    }

    resto = (soma * 10) % 11

    if (resto === 10 || resto === 11) {
      resto = 0
    }

    if (resto !== Number.parseInt(cpfLimpo.substring(9, 10))) {
      setResultado("CPF inválido")
      return
    }

    soma = 0

    for (let i = 1; i <= 10; i++) {
      soma = soma + Number.parseInt(cpfLimpo.substring(i - 1, i)) * (12 - i)
    }

    resto = (soma * 10) % 11

    if (resto === 10 || resto === 11) {
      resto = 0
    }

    if (resto !== Number.parseInt(cpfLimpo.substring(10, 11))) {
      setResultado("CPF inválido")
    } else {
      setResultado("CPF válido")
    }
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Validador de CPF</h1>
      <p className="mb-4 text-black/60">Digite um CPF e clique em Validar CPF para verificar se ele é válido ou falso.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <div className="space-y-4">
        <input
          type="text"
          value={cpf}
          onChange={(e) => setCPF(e.target.value)}
          placeholder="Digite o CPF"
          className="border rounded px-2 py-1 w-full"
        />
        <button onClick={validarCPF} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Validar CPF
        </button>
        {resultado && (
          <p className={`text-xl font-bold ${resultado === "CPF válido" ? "text-green-500" : "text-red-500"}`}>
            {resultado}
          </p>
        )}
      </div>
      </div>
    </div>
  )
}

