"use client";

import { CardServico } from "@/components/card-servico";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SearchBar } from "@/components/ui/search-bar";
import { useState } from "react";

export default function Servicos() {
  const [searchQuery, setSearchQuery] = useState("");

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
      titulo: "Gerador de titulo de eleitor",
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
      titulo: "Conversor de dados para Json",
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
    <div className="w-full min-h-screen">
      <PageHeader
        title="Serviços"
        description="Aqui você encontra várias ferramentas úteis para o seu dia a dia."
        showBackButton={true}
      />
      <div className="container mx-auto py-8 px-4">
        <SearchBar onSearch={handleSearch} placeholder="Buscar serviços..." />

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
        <Card className="mb-8">
          <CardContent>
            <p className="mt-5">
              Aqui você encontrará uma variedade de ferramentas úteis para
              facilitar suas tarefas diárias, tanto pessoais quanto
              profissionais. Nossas ferramentas são projetadas para serem fáceis
              de usar e eficientes, economizando seu tempo e esforço.
            </p>
            <h3 className="font-semibold mt-4">
              Por que usar nossas ferramentas?
            </h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Gratuitas e acessíveis a todos</li>
              <li>Fáceis de usar, sem necessidade de cadastro</li>
              <li>Atualizadas regularmente para garantir precisão</li>
              <li>Abrangem uma ampla gama de necessidades</li>
              <li>Economizam tempo em tarefas repetitivas</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como usar nossos serviços</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Use a barra de pesquisa para encontrar rapidamente a ferramenta
                desejada
              </li>
              <li>Clique no card da ferramenta para acessá-la</li>
              <li>
                Siga as instruções específicas de cada ferramenta para obter o
                resultado desejado
              </li>
              <li>
                Aproveite os resultados e economize tempo em suas tarefas!
              </li>
            </ol>
            <p className="mt-4">
              Estamos sempre trabalhando para adicionar novas ferramentas e
              melhorar as existentes. Se você tiver sugestões ou feedback, não
              hesite em nos contatar!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
