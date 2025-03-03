"use client"

import { CardServico } from "@/components/card-servico"
import { SearchBar } from "@/components/ui/search-bar"
import { useState } from "react"

export default function Servicos() {
  const [searchQuery, setSearchQuery] = useState("")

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
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 px-4">
        <h1 className="text-4xl font-bold mb-4 text-black/60">Serviços da Utilizi</h1>
        <p className="mb-4 text-black/60">Aqui você encontra várias ferramentas úteis para o seu dia a dia.</p>
      </div>

      <div className="container mx-auto py-8 px-4">
        <SearchBar onSearch={handleSearch} placeholder="Buscar serviços..." />

        <div className="flex h-full w-full flex-wrap gap-4 p-2 justify-center items-center my-4">
          {filteredServicos.map((servico) => (
            <CardServico key={servico.link} link={servico.link} titulo={servico.titulo} />
          ))}
        </div>
      </div>
    </div>
  )
}

