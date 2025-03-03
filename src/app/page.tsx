"use client"

import { CardServico } from "@/components/card-servico"
import { BackgroundBoxes } from "@/components/ui/background-boxes"
import { BackgroundBeams } from "@/components/ui/background-beams"
import { SearchBar } from "@/components/ui/search-bar"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DiagonalGridPattern } from "@/components/ui/diagonal-grid-pattern"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const servicos = [
    { link: "/servicos/lorem-ipsum", titulo: "Gerador de Lorem Ipsum" },
    { link: "/servicos/gerador-rg", titulo: "Gerador de RG" },
    { link: "/servicos/gerador-cpf", titulo: "Gerador de CPF" },
    { link: "/servicos/gerador-cnpj", titulo: "Gerador de CNPJ" },
    { link: "/servicos/gerador-cnh", titulo: "Gerador de CNH" },
    { link: "/servicos/gerador-numeros-aleatorios", titulo: "Gerador de números aleatórios" },
    { link: "/servicos/gerador-placa-veiculo", titulo: "Gerador de placa de veículo" },
    { link: "/servicos/gerador-titulo-eleitor", titulo: "Gerador de titulo de eleitor" },
    { link: "/servicos/gerador-cartao-credito", titulo: "Gerador de cartão de crédito" },
    { link: "/servicos/gerador-senha", titulo: "Gerador de senha" },
    { link: "/servicos/gerador-cep", titulo: "Gerador de CEP" },
    { link: "/servicos/calculadora-imc", titulo: "Calculadora de IMC" },
    { link: "/servicos/calculadora-porcentagem", titulo: "Calculadora de Porcentagem" },
    { link: "/servicos/conversor-moeda", titulo: "Conversor de Moedas" },
    { link: "/servicos/conversor-json", titulo: "Conversor de dados para Json" },
    { link: "/servicos/conversor-unidades", titulo: "Conversor de Unidades" },
    { link: "/servicos/contador-dias", titulo: "Contador de Dias" },
    { link: "/servicos/inverter-texto", titulo: "Inverter Texto" },
    { link: "/servicos/validador-rg", titulo: "Validador de RG" },
    { link: "/servicos/validador-cpf", titulo: "Validador de CPF" },
    { link:"/servicos/validador-cnh", titulo: "Validador de CNH" },
    { link:"/servicos/validador-cnpj", titulo: "Validador de CNPJ" },
    { link:"/servicos/validador-placa", titulo: "Validador de Placas Veiculares" },
    { link:"/servicos/validador-titulo-eleitor", titulo: "Validador de Título de Eleitor" },
    { link: "/servicos/timer", titulo: "Timer" },
    { link: "/servicos/tradutor-binario", titulo: "Tradutor e Decodificador Binário" },
    { link: "/servicos/remover-acentos", titulo: "Remover Acentos" },
    { link: "/servicos/ordenador-alfabetico", titulo: "Ordenador Alfabético" },
    { link: "/servicos/contador-caracteres", titulo: "Contador de Caracteres" },
    { link: "/servicos/corretor-ortografico", titulo: "Corretor Ortográfico" },
  ]

  const filteredServicos = searchQuery
    ? servicos.filter((servico) => servico.titulo.toLowerCase().includes(searchQuery.toLowerCase()))
    : servicos

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <div className="relative h-[350px] w-full flex flex-col justify-center items-center overflow-hidden">
          {/* Fundo com animações */}
          {mounted && (
            <>
              <div className="absolute inset-0 bg-gradient-to-b from-green-100 to-green-200 z-0"></div>
              {/* <BackgroundBoxes className="absolute inset-0 z-10 opacity-40" /> */}
              {/* <BackgroundBeams className="absolute inset-0 z-20 opacity-50" /> */}
              {/* <DiagonalGridPattern className="absolute inset-0 z-10 opacity-40" /> */}
            </>
          )}

          {/* Conteúdo do banner */}
          <motion.div
            className="relative z-30 text-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black/80">Bem-vindo ao Utilizi BR</h1>
            <p className="mb-6 text-lg text-black/70 max-w-2xl">
              Aqui você encontra várias ferramentas úteis para o seu dia a dia. Soluções práticas para facilitar sua
              vida pessoal e profissional.
            </p>
            <SearchBar onSearch={handleSearch} placeholder="Buscar ferramentas..." />
          </motion.div>
        </div>

        <div className="container mx-auto py-8">
          <div className="flex h-full w-full flex-wrap gap-4 p-2 justify-center items-center my-4">
            {filteredServicos.map((servico) => (
              <CardServico key={servico.link} link={servico.link} titulo={servico.titulo} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

