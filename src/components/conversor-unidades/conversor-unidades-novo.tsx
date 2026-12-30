"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, RefreshCw } from "lucide-react"

// Definição das categorias e unidades
const categorias = [
  {
    id: "moeda",
    nome: "Moeda",
    unidades: [
      { id: "brl", nome: "Real Brasileiro (BRL)" },
      { id: "usd", nome: "Dólar dos Estados Unidos (USD)" },
      { id: "eur", nome: "Euro (EUR)" },
      { id: "gbp", nome: "Libra Esterlina (GBP)" },
      { id: "jpy", nome: "Iene Japonês (JPY)" },
      { id: "cny", nome: "Yuan Chinês (CNY)" },
    ],
    taxas: {
      brl: 1,
      usd: 0.2,
      eur: 0.18,
      gbp: 0.16,
      jpy: 30.5,
      cny: 1.45,
    },
  },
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
    fatores: {
      mm: 0.001,
      cm: 0.01,
      m: 1,
      km: 1000,
      in: 0.0254,
      ft: 0.3048,
      yd: 0.9144,
      mi: 1609.344,
    },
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
    fatores: {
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
    fatores: {
      mg: 0.000001,
      g: 0.001,
      kg: 1,
      t: 1000,
      oz: 0.0283495,
      lb: 0.453592,
    },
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
    fatores: {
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
    fatores: {
      mps: 1,
      kph: 0.277778,
      mph: 0.44704,
      fps: 0.3048,
      kn: 0.514444,
    },
  },
  {
    id: "temperatura",
    nome: "Temperatura",
    unidades: [
      { id: "c", nome: "Celsius (°C)" },
      { id: "f", nome: "Fahrenheit (°F)" },
      { id: "k", nome: "Kelvin (K)" },
    ],
    // Temperatura usa conversão especial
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
    fatores: {
      ms: 0.001,
      s: 1,
      min: 60,
      h: 3600,
      d: 86400,
      wk: 604800,
      mo: 2592000,
      yr: 31536000,
    },
  },
]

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

// Função para converter moeda (caso especial)
const converterMoeda = (
  valor: number,
  de: string,
  para: string,
  taxas: Record<string, number>
): number => {
  if (de === para) return valor

  // Converter para a moeda base (BRL) primeiro
  const valorEmBRL = valor * (1 / taxas[de])

  // Converter de BRL para a moeda desejada
  return valorEmBRL * taxas[para]
}

// Função para formatar o resultado com base na categoria
const formatarResultado = (valor: number, categoria: string): string => {
  if (categoria === "moeda") {
    return valor.toFixed(2)
  } else if (categoria === "temperatura") {
    return valor.toFixed(1)
  } else {
    // Para valores muito pequenos ou muito grandes, use notação científica
    if (valor < 0.001 || valor > 100000) {
      return valor.toExponential(4)
    }
    // Para valores normais, use até 4 casas decimais
    return valor.toFixed(4).replace(/\.?0+$/, "")
  }
}

export function ConversorUnidadesNovo() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("comprimento")
  const [valor, setValor] = useState<string>("1")
  const [unidadeDe, setUnidadeDe] = useState<string>("")
  const [unidadePara, setUnidadePara] = useState<string>("")
  const [resultado, setResultado] = useState<number | null>(null)
  const [resultadoFormatado, setResultadoFormatado] = useState<string>("")

  // Configurações iniciais para cada categoria
  const configuracoesIniciais = {
    moeda: { valor: "100", de: "brl", para: "usd" },
    comprimento: { valor: "1", de: "mi", para: "km" },
    volume: { valor: "1", de: "gal", para: "l" },
    massa: { valor: "1", de: "lb", para: "kg" },
    area: { valor: "1", de: "yd2", para: "m2" },
    velocidade: { valor: "1", de: "mph", para: "kph" },
    temperatura: { valor: "1", de: "c", para: "f" },
    tempo: { valor: "1", de: "h", para: "min" },
  }

  // Inicializar as unidades padrão quando a categoria muda
  useEffect(() => {
    const config = configuracoesIniciais[categoriaAtiva as keyof typeof configuracoesIniciais]
    if (config) {
      setValor(config.valor)
      setUnidadeDe(config.de)
      setUnidadePara(config.para)
    } else {
      // Fallback para a primeira categoria se não encontrar
      const categoria = categorias.find((c) => c.id === categoriaAtiva)
      if (categoria && categoria.unidades.length >= 2) {
        setValor("1")
        setUnidadeDe(categoria.unidades[0].id)
        setUnidadePara(categoria.unidades[1].id)
      }
    }
  }, [categoriaAtiva])

  // Realizar a conversão sempre que os valores mudarem
  useEffect(() => {
    if (valor && unidadeDe && unidadePara) {
      converter()
    }
  }, [valor, unidadeDe, unidadePara])

  const converter = () => {
    if (!valor || !unidadeDe || !unidadePara) return

    const valorNumerico = Number(valor)
    if (isNaN(valorNumerico)) return

    const categoria = categorias.find((c) => c.id === categoriaAtiva)
    if (!categoria) return

    let resultadoConversao: number

    // Caso especial para temperatura
    if (categoriaAtiva === "temperatura") {
      resultadoConversao = converterTemperatura(valorNumerico, unidadeDe, unidadePara)
    }
    // Caso especial para moeda
    else if (categoriaAtiva === "moeda" && "taxas" in categoria) {
      resultadoConversao = converterMoeda(valorNumerico, unidadeDe, unidadePara, categoria.taxas)
    }
    // Para outras categorias, usamos os fatores de conversão
    else if ("fatores" in categoria) {
      const fatores = categoria.fatores as unknown as Record<string, number>
      const fatorDe = fatores[unidadeDe]
      const fatorPara = fatores[unidadePara]
      resultadoConversao = (valorNumerico * fatorDe) / fatorPara
    } else {
      return
    }

    setResultado(resultadoConversao)
    setResultadoFormatado(formatarResultado(resultadoConversao, categoriaAtiva))
  }

  const trocarUnidades = () => {
    const temp = unidadeDe
    setUnidadeDe(unidadePara)
    setUnidadePara(temp)
  }

  const categoriaAtual = categorias.find((c) => c.id === categoriaAtiva)

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Seleção de categoria */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 mb-8">
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            onClick={() => setCategoriaAtiva(categoria.id)}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              categoriaAtiva === categoria.id
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {categoria.nome}
          </button>
        ))}
      </div>

      {/* Conversor principal */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="text-xl font-bold mb-4 text-green-700">{categoriaAtual?.nome}</div>

        <div className="grid gap-6">
          {/* Entrada de valor */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Quero converter:</label>
            <input
              type="text"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
            />
          </div>

          {/* Seleção de unidades */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">De:</label>
              <select
                value={unidadeDe}
                onChange={(e) => setUnidadeDe(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {categoriaAtual?.unidades.map((unidade) => (
                  <option key={unidade.id} value={unidade.id}>
                    {unidade.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center">
              <button
                onClick={trocarUnidades}
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Trocar unidades"
              >
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Para:</label>
              <select
                value={unidadePara}
                onChange={(e) => setUnidadePara(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {categoriaAtual?.unidades.map((unidade) => (
                  <option key={unidade.id} value={unidade.id}>
                    {unidade.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Resultado */}
          {resultado !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-6 bg-green-50 rounded-lg border border-green-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">Resultado:</div>
                  <div className="text-3xl font-bold text-green-700">
                    {resultadoFormatado}{" "}
                    <span className="text-lg font-normal">
                      {categoriaAtual?.unidades.find((u) => u.id === unidadePara)?.nome.split(" ")[0]}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-green-500" />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Conversões populares */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Conversões Populares</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categorias.slice(0, 6).map((categoria) => {
            const config = configuracoesIniciais[categoria.id as keyof typeof configuracoesIniciais]
            if (!config) return null

            let resultadoRapido: number | null = null
            const valorNumerico = Number(config.valor)

            if (categoria.id === "temperatura") {
              resultadoRapido = converterTemperatura(valorNumerico, config.de, config.para)
            } else if (categoria.id === "moeda" && "taxas" in categoria) {
              resultadoRapido = converterMoeda(valorNumerico, config.de, config.para, categoria.taxas)
            } else if ("fatores" in categoria) {
              const fatores = categoria.fatores as unknown as Record<string, number>
              const fatorDe = fatores[config.de]
              const fatorPara = fatores[config.para]
              resultadoRapido = (valorNumerico * fatorDe) / fatorPara
            } else {
              resultadoRapido = null
            }

            const resultadoFormatadoRapido = resultadoRapido
              ? formatarResultado(resultadoRapido, categoria.id)
              : ""

            const unidadeDeNome = categoria.unidades.find((u) => u.id === config.de)?.nome.split(" ")[0]
            const unidadeParaNome = categoria.unidades.find((u) => u.id === config.para)?.nome.split(" ")[0]

            return (
              <div key={categoria.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-700 mb-1">{categoria.nome}</div>
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {config.valor} {unidadeDeNome} =
                  </div>
                  <div className="font-bold">
                    {resultadoFormatadoRapido} {unidadeParaNome}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setCategoriaAtiva(categoria.id)
                    setValor(config.valor)
                    setUnidadeDe(config.de)
                    setUnidadePara(config.para)
                  }}
                  className="mt-2 text-xs text-green-600 hover:text-green-800 transition-colors"
                >
                  Conversão estendida →
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Informações adicionais */}
      <div className="mt-8 text-sm text-gray-600">
        <p>
          O Utilizi BR oferece um dos serviços de conversão de unidades mais completos da web. Você pode descobrir
          rapidamente quantas libras é um quilo, quantos dólares é um euro, quantos centímetros é um pé, bem como
          converter áreas, volumes, temperaturas e muito mais.
        </p>
        <p className="mt-2">
          Use nossa calculadora para converter praticamente qualquer unidade de medida no mundo, seja para estudos,
          trabalho ou uso pessoal.
        </p>
      </div>
    </div>
  )
}

