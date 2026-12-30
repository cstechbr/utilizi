"use client";

import { CardServico } from "@/components/card-servico";
import { SearchBar } from "@/components/ui/search-bar";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lista de serviços com status de implementação
  const servicos = [
    {
      link: "/servicos/lorem-ipsum",
      titulo: "Gerador de Lorem Ipsum",
      implementado: true,
    },
    {
      link: "/servicos/gerador-rg",
      titulo: "Gerador de RG",
      implementado: true,
    },
    {
      link: "/servicos/gerador-cpf",
      titulo: "Gerador de CPF",
      implementado: true,
    },
    {
      link: "/servicos/gerador-cnpj",
      titulo: "Gerador de CNPJ",
      implementado: true,
    },
    {
      link: "/servicos/gerador-cnh",
      titulo: "Gerador de CNH",
      implementado: true,
    },
    {
      link: "/servicos/gerador-numeros-aleatorios",
      titulo: "Gerador de números aleatórios",
      implementado: true,
    },
    {
      link: "/servicos/gerador-placa-veiculo",
      titulo: "Gerador de placa de veículo",
      implementado: true,
    },
    {
      link: "/servicos/gerador-titulo-eleitor",
      titulo: "Gerador de título de eleitor",
      implementado: true,
    },
    {
      link: "/servicos/gerador-cartao-credito",
      titulo: "Gerador de cartão de crédito",
      implementado: true,
    },
    {
      link: "/servicos/gerador-senha",
      titulo: "Gerador de senha",
      implementado: true,
    },
    {
      link: "/servicos/gerador-cep",
      titulo: "Gerador de CEP",
      implementado: true,
    },
    {
      link: "/servicos/calculadora-imc",
      titulo: "Calculadora de IMC",
      implementado: true,
    },
    {
      link: "/servicos/calculadora-porcentagem",
      titulo: "Calculadora de Porcentagem",
      implementado: true,
    },
    {
      link: "/servicos/conversor-moeda",
      titulo: "Conversor de Moedas",
      implementado: true,
    },
    {
      link: "/servicos/conversor-json",
      titulo: "Conversor de dados para JSON",
      implementado: true,
    },
    {
      link: "/servicos/conversor-unidades",
      titulo: "Conversor de Unidades",
      implementado: true,
    },
    {
      link: "/servicos/contador-dias",
      titulo: "Contador de Dias",
      implementado: true,
    },
    {
      link: "/servicos/inverter-texto",
      titulo: "Inverter Texto",
      implementado: true,
    },
    {
      link: "/servicos/validador-rg",
      titulo: "Validador de RG",
      implementado: true,
    },
    {
      link: "/servicos/validador-cpf",
      titulo: "Validador de CPF",
      implementado: true,
    },
    {
      link: "/servicos/validador-cnh",
      titulo: "Validador de CNH",
      implementado: true,
    },
    {
      link: "/servicos/validador-cnpj",
      titulo: "Validador de CNPJ",
      implementado: true,
    },
    {
      link: "/servicos/validador-placa",
      titulo: "Validador de Placas Veiculares",
      implementado: true,
    },
    {
      link: "/servicos/validador-titulo-eleitor",
      titulo: "Validador de Título de Eleitor",
      implementado: true,
    },
    { link: "/servicos/timer", titulo: "Timer", implementado: true },
    {
      link: "/servicos/tradutor-binario",
      titulo: "Tradutor e Decodificador Binário",
      implementado: true,
    },
    {
      link: "/servicos/remover-acentos",
      titulo: "Remover Acentos",
      implementado: true,
    },
    {
      link: "/servicos/ordenador-alfabetico",
      titulo: "Ordenador Alfabético",
      implementado: true,
    },
    {
      link: "/servicos/contador-caracteres",
      titulo: "Contador de Caracteres",
      implementado: true,
    },
    {
      link: "/servicos/corretor-ortografico",
      titulo: "Corretor Ortográfico",
      implementado: false,
    },
  ];

  const filteredServicos = searchQuery
    ? servicos.filter((servico) =>
        servico.titulo.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : servicos;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <div className="relative h-[350px] w-full flex flex-col justify-center items-center overflow-hidden">
          {/* Fundo com animações */}
          {mounted && (
            <>
              <div className="absolute inset-0 bg-gradient-to-b from-green-100 to-green-200 z-0"></div>
            </>
          )}

          {/* Conteúdo do banner */}
          <motion.div
            className="relative z-30 text-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-xl md:text-5xl font-bold mb-4 text-black/80">
              Ferramentas online gratuitas para o dia a dia
            </h1>
            <p className="mb-6 text-sm md:text-lg text-black/70 max-w-2xl">
              Aqui você encontra várias ferramentas úteis para o seu dia a dia.
              <br />
              Soluções práticas para facilitar sua vida pessoal e profissional.
            </p>
            <SearchBar
              onSearch={handleSearch}
              placeholder="Buscar ferramenta..."
            />
          </motion.div>
        </div>

        <div className="container mx-auto py-8">
          <div className="flex h-full w-full flex-wrap gap-4 p-2 justify-center items-center my-4">
            {filteredServicos.map((servico) => (
              <CardServico
                key={servico.link}
                link={servico.link}
                titulo={servico.titulo}
                implementado={servico.implementado}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
