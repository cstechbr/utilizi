"use client"

import { useState } from "react"
import { IMaskInput } from "react-imask"

interface IMCCategory {
  range: [number, number]
  label: string
  description: string
  color: string
}

const imcCategories: IMCCategory[] = [
  {
    range: [0, 18.5],
    label: "Abaixo do normal",
    description:
      "Procure um médico. Algumas pessoas têm um baixo peso por características do seu organismo e tudo bem. Outras podem estar enfrentando problemas, como a desnutrição. É preciso saber qual é o caso.",
    color: "text-yellow-500",
  },
  {
    range: [18.6, 24.9],
    label: "Normal",
    description:
      "Que bom que você está com o peso normal! E o melhor jeito de continuar assim é mantendo um estilo de vida ativo e uma alimentação equilibrada.",
    color: "text-green-500",
  },
  {
    range: [25.0, 29.9],
    label: "Sobrepeso",
    description:
      "Ele é, na verdade, uma pré-obesidade e muitas pessoas nessa faixa já apresentam doenças associadas, como diabetes e hipertensão. Importante rever hábitos e buscar ajuda antes de, por uma série de fatores, entrar na faixa da obesidade pra valer.",
    color: "text-yellow-500",
  },
  {
    range: [30.0, 34.9],
    label: "Obesidade grau I",
    description:
      "Sinal de alerta! Chegou na hora de se cuidar, mesmo que seus exames sejam normais. Vamos dar início a mudanças hoje! Cuide de sua alimentação. Você precisa iniciar um acompanhamento com nutricionista e/ou endocrinologista.",
    color: "text-orange-500",
  },
  {
    range: [35.0, 39.9],
    label: "Obesidade grau II",
    description:
      "Mesmo que seus exames aparentem estar normais, é hora de se cuidar, iniciando mudanças no estilo de vida com o acompanhamento próximo de profissionais de saúde.",
    color: "text-red-500",
  },
  {
    range: [40.0, Number.POSITIVE_INFINITY],
    label: "Obesidade grau III",
    description:
      "Aqui o sinal é vermelho, com forte probabilidade de já existirem doenças muito graves associadas. O tratamento deve ser ainda mais urgente.",
    color: "text-red-700",
  },
]

export default function CalculadoraIMC() {
  const [tipo, setTipo] = useState("adulto")
  const [sexo, setSexo] = useState("homem")
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [resultado, setResultado] = useState<number | null>(null)
  const [categoria, setCategoria] = useState<IMCCategory | null>(null)

  const calcularIMC = () => {
    if (peso && altura) {
      const pesoNum = Number.parseFloat(peso)
      const alturaNum = Number.parseFloat(altura.replace(",", "."))
      const imc = pesoNum / (alturaNum * alturaNum)
      setResultado(imc)

      const cat = imcCategories.find((c) => imc >= c.range[0] && imc <= c.range[1])
      setCategoria(cat || null)
    } else {
      setResultado(null)
      setCategoria(null)
    }
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Calculadora de IMC</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode calcular seu IMC.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <div className="space-y-4">
        <div>
          <label className="block mb-2">Selecione:</label>
          <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="border rounded px-2 py-1">
            <option value="crianca">Criança</option>
            <option value="adulto">Adulto (Acima de 19 anos)</option>
          </select>
        </div>
        <div>
          <label className="block mb-2">Sexo:</label>
          <select value={sexo} onChange={(e) => setSexo(e.target.value)} className="border rounded px-2 py-1">
            <option value="homem">Homem</option>
            <option value="mulher">Mulher</option>
          </select>
        </div>
        <div>
          <label className="block mb-2">Peso (kg):</label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block mb-2">Altura (m):</label>
          <IMaskInput
            mask="0,00"
            value={altura}
            onAccept={(value) => setAltura(value)}
            placeholder="1,70"
            className="border rounded px-2 py-1"
          />
        </div>
        <button onClick={calcularIMC} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Calcular IMC
        </button>
        {resultado !== null && (
          <div>
            <p className="text-xl font-bold">Seu IMC é: {resultado.toFixed(2)}</p>
            {categoria && (
              <div className={`mt-4 p-4 border rounded ${categoria.color}`}>
                <h2 className="text-lg font-bold">{categoria.label}</h2>
                <p>{categoria.description}</p>
              </div>
            )}
          </div>
        )}
      </div>
        </div>
    </div>
  )
}

