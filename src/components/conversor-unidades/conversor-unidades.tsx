"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Definição das categorias e unidades
const categorias = [
  {
    id: "comprimento",
    nome: "Comprimento",
    unidades: [
      { id: "mm", nome: "Milímetros (mm)" },
      { id: "cm", nome: "Centímetros (cm)" },
      { id: "m", nome: "Metros (m)" },
      { id: "km", nome: "Quilômetros (km)" },
      { id: "in", nome: "Polegadas (in)" },
      { id: "ft", nome: "Pés (ft)" },
      { id: "yd", nome: "Jardas (yd)" },
      { id: "mi", nome: "Milhas (mi)" },
    ],
  },
  {
    id: "massa",
    nome: "Massa",
    unidades: [
      { id: "mg", nome: "Miligramas (mg)" },
      { id: "g", nome: "Gramas (g)" },
      { id: "kg", nome: "Quilogramas (kg)" },
      { id: "t", nome: "Toneladas (t)" },
      { id: "oz", nome: "Onças (oz)" },
      { id: "lb", nome: "Libras (lb)" },
    ],
  },
  {
    id: "volume",
    nome: "Volume",
    unidades: [
      { id: "ml", nome: "Mililitros (ml)" },
      { id: "l", nome: "Litros (l)" },
      { id: "m3", nome: "Metros cúbicos (m³)" },
      { id: "gal", nome: "Galões (gal)" },
      { id: "pt", nome: "Pints (pt)" },
      { id: "qt", nome: "Quarts (qt)" },
      { id: "fl_oz", nome: "Onças fluidas (fl oz)" },
      { id: "cup", nome: "Xícaras (cup)" },
      { id: "tbsp", nome: "Colheres de sopa (tbsp)" },
      { id: "tsp", nome: "Colheres de chá (tsp)" },
    ],
  },
  {
    id: "area",
    nome: "Área",
    unidades: [
      { id: "mm2", nome: "Milímetros quadrados (mm²)" },
      { id: "cm2", nome: "Centímetros quadrados (cm²)" },
      { id: "m2", nome: "Metros quadrados (m²)" },
      { id: "ha", nome: "Hectares (ha)" },
      { id: "km2", nome: "Quilômetros quadrados (km²)" },
      { id: "in2", nome: "Polegadas quadradas (in²)" },
      { id: "ft2", nome: "Pés quadrados (ft²)" },
      { id: "yd2", nome: "Jardas quadradas (yd²)" },
      { id: "ac", nome: "Acres (ac)" },
      { id: "mi2", nome: "Milhas quadradas (mi²)" },
    ],
  },
  {
    id: "temperatura",
    nome: "Temperatura",
    unidades: [
      { id: "c", nome: "Celsius (°C)" },
      { id: "f", nome: "Fahrenheit (°F)" },
      { id: "k", nome: "Kelvin (K)" },
    ],
  },
  {
    id: "tempo",
    nome: "Tempo",
    unidades: [
      { id: "ms", nome: "Milissegundos (ms)" },
      { id: "s", nome: "Segundos (s)" },
      { id: "min", nome: "Minutos (min)" },
      { id: "h", nome: "Horas (h)" },
      { id: "d", nome: "Dias (d)" },
      { id: "wk", nome: "Semanas (wk)" },
      { id: "mo", nome: "Meses (mo)" },
      { id: "yr", nome: "Anos (yr)" },
    ],
  },
  {
    id: "velocidade",
    nome: "Velocidade",
    unidades: [
      { id: "mps", nome: "Metros por segundo (m/s)" },
      { id: "kph", nome: "Quilômetros por hora (km/h)" },
      { id: "mph", nome: "Milhas por hora (mph)" },
      { id: "fps", nome: "Pés por segundo (ft/s)" },
      { id: "kn", nome: "Nós (kn)" },
    ],
  },
]

// Fatores de conversão para cada unidade (em relação à unidade base de cada categoria)
const fatoresConversao: Record<string, Record<string, number>> = {
  comprimento: {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344,
  },
  massa: {
    mg: 0.000001,
    g: 0.001,
    kg: 1,
    t: 1000,
    oz: 0.0283495,
    lb: 0.453592,
  },
  volume: {
    ml: 0.001,
    l: 1,
    m3: 1000,
    gal: 3.78541,
    pt: 0.473176,
    qt: 0.946353,
    fl_oz: 0.0295735,
    cup: 0.24,
    tbsp: 0.0147868,
    tsp: 0.00492892,
  },
  area: {
    mm2: 0.000001,
    cm2: 0.0001,
    m2: 1,
    ha: 10000,
    km2: 1000000,
    in2: 0.00064516,
    ft2: 0.092903,
    yd2: 0.836127,
    ac: 4046.86,
    mi2: 2589988.11,
  },
  temperatura: {
    c: 1,
    f: 1,
    k: 1,
  },
  tempo: {
    ms: 0.001,
    s: 1,
    min: 60,
    h: 3600,
    d: 86400,
    wk: 604800,
    mo: 2592000,
    yr: 31536000,
  },
  velocidade: {
    mps: 1,
    kph: 0.277778,
    mph: 0.44704,
    fps: 0.3048,
    kn: 0.514444,
  },
}

// Função para converter temperatura (caso especial)
const converterTemperatura = (valor: number, de: string, para: string): number => {
  if (de === para) return valor

  // Converter para Celsius primeiro
  let celsius
  if (de === "c") {
    celsius = valor
  } else if (de === "f") {
    celsius = (valor - 32) * (5 / 9)
  } else if (de === "k") {
    celsius = valor - 273.15
  } else {
    return 0
  }

  // Converter de Celsius para a unidade desejada
  if (para === "c") {
    return celsius
  } else if (para === "f") {
    return celsius * (9 / 5) + 32
  } else if (para === "k") {
    return celsius + 273.15
  } else {
    return 0
  }
}

export function ConversorUnidades() {
  const [categoriaAtual, setCategoriaAtual] = useState("comprimento")
  const [unidadeDe, setUnidadeDe] = useState("")
  const [unidadePara, setUnidadePara] = useState("")
  const [valor, setValor] = useState<number | string>("")
  const [resultado, setResultado] = useState<number | null>(null)
  const [formula, setFormula] = useState<string>("")

  // Inicializar as unidades padrão quando a categoria muda
  useEffect(() => {
    const categoria = categorias.find((c) => c.id === categoriaAtual)
    if (categoria && categoria.unidades.length >= 2) {
      setUnidadeDe(categoria.unidades[0].id)
      setUnidadePara(categoria.unidades[1].id)
    }
    setValor("")
    setResultado(null)
    setFormula("")
  }, [categoriaAtual])

  const converter = () => {
    if (valor === "" || !unidadeDe || !unidadePara) return

    const valorNumerico = Number(valor)
    if (isNaN(valorNumerico)) return

    let resultadoConversao: number
    let formulaConversao: string

    // Caso especial para temperatura
    if (categoriaAtual === "temperatura") {
      resultadoConversao = converterTemperatura(valorNumerico, unidadeDe, unidadePara)

      if (unidadeDe === "c" && unidadePara === "f") {
        formulaConversao = `${valorNumerico}°C × (9/5) + 32 = ${resultadoConversao.toFixed(4)}°F`
      } else if (unidadeDe === "c" && unidadePara === "k") {
        formulaConversao = `${valorNumerico}°C + 273.15 = ${resultadoConversao.toFixed(4)}K`
      } else if (unidadeDe === "f" && unidadePara === "c") {
        formulaConversao = `(${valorNumerico}°F - 32) × (5/9) = ${resultadoConversao.toFixed(4)}°C`
      } else if (unidadeDe === "f" && unidadePara === "k") {
        formulaConversao = `(${valorNumerico}°F - 32) × (5/9) + 273.15 = ${resultadoConversao.toFixed(4)}K`
      } else if (unidadeDe === "k" && unidadePara === "c") {
        formulaConversao = `${valorNumerico}K - 273.15 = ${resultadoConversao.toFixed(4)}°C`
      } else if (unidadeDe === "k" && unidadePara === "f") {
        formulaConversao = `(${valorNumerico}K - 273.15) × (9/5) + 32 = ${resultadoConversao.toFixed(4)}°F`
      } else {
        formulaConversao = `${valorNumerico} = ${resultadoConversao.toFixed(4)}`
      }
    } else {
      // Para outras categorias, usamos os fatores de conversão
      const fatorDe = fatoresConversao[categoriaAtual][unidadeDe]
      const fatorPara = fatoresConversao[categoriaAtual][unidadePara]
      resultadoConversao = (valorNumerico * fatorDe) / fatorPara

      const unidadeDeNome = categorias
        .find((c) => c.id === categoriaAtual)
        ?.unidades.find((u) => u.id === unidadeDe)
        ?.nome.split(" ")[0]

      const unidadeParaNome = categorias
        .find((c) => c.id === categoriaAtual)
        ?.unidades.find((u) => u.id === unidadePara)
        ?.nome.split(" ")[0]

      formulaConversao = `${valorNumerico} ${unidadeDeNome} × (${fatorDe}/${fatorPara}) = ${resultadoConversao.toFixed(6)} ${unidadeParaNome}`
    }

    setResultado(resultadoConversao)
    setFormula(formulaConversao)
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Conversor de Unidades</CardTitle>
        <CardDescription className="text-center">
          Converta entre diferentes unidades de medida para matemática, cozinha, engenharia e mais
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="comprimento" value={categoriaAtual} onValueChange={setCategoriaAtual}>
          <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 mb-6">
            {categorias.map((categoria) => (
              <TabsTrigger key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </TabsTrigger>
            ))}
          </TabsList>

          {categorias.map((categoria) => (
            <TabsContent key={categoria.id} value={categoria.id}>
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">De:</label>
                    <select
                      value={unidadeDe}
                      onChange={(event) => setUnidadeDe(event.target.value)}
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                      {categoria.unidades.map((unidade) => (
                        <option key={unidade.id} value={unidade.id}>{unidade.nome}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Para:</label>
                    <select
                      value={unidadePara}
                      onChange={(event) => setUnidadePara(event.target.value)}
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                      {categoria.unidades.map((unidade) => (
                        <option key={unidade.id} value={unidade.id}>{unidade.nome}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Valor:</label>
                    <Input
                      type="number"
                      value={valor}
                      onChange={(e) => setValor(e.target.value)}
                      placeholder="Digite o valor a ser convertido"
                    />
                  </div>
                  <Button onClick={converter} className="bg-green-600 hover:bg-green-700">
                    Converter
                  </Button>
                </div>

                {resultado !== null && (
                  <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                    <div className="text-lg font-medium">Resultado:</div>
                    <div className="text-2xl font-bold text-green-700">{resultado.toFixed(6)}</div>
                    <div className="text-sm text-gray-600 mt-2">
                      <span className="font-medium">Fórmula:</span> {formula}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}

