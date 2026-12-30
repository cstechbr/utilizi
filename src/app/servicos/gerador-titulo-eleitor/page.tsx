"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

function gerarTituloEleitor() {
  const inscricao = Math.floor(Math.random() * 1000000000)
    .toString()
    .padStart(9, "0");
  const uf = Math.floor(Math.random() * 28) + 1;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(inscricao[i]) * (10 - i);
  }
  let dv1 = soma % 11;
  if (dv1 === 10) dv1 = 0;

  soma = dv1 * 2;
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(inscricao[i]) * (9 - i);
  }
  let dv2 = soma % 11;
  if (dv2 === 10) dv2 = 0;

  return `${inscricao}${uf.toString().padStart(2, "0")}${dv1}${dv2}`;
}

export default function GeradorTituloEleitor() {
  const [titulo, setTitulo] = useState("");

  const handleGerar = () => {
    setTitulo(gerarTituloEleitor());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de Título de Eleitor"
        description="Gera números fictícios no formato de título de eleitor para testar campos e protótipos. Clique em Gerar Título de Eleitor e copie o resultado; não é documento oficial."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <button
          onClick={handleGerar}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Gerar Título de Eleitor
        </button>
        {titulo && (
          <div>
            <h2 className="text-xl font-bold mb-2">
              Título de Eleitor gerado:
            </h2>
            <p className="text-2xl">{titulo}</p>
            <CopyToClipboard text={titulo}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar Título de Eleitor
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é o Título de Eleitor?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O Título de Eleitor é um documento oficial que comprova o registro
              do cidadão junto à Justiça Eleitoral brasileira, habilitando-o a
              votar. Cada título possui um número único que identifica o
              eleitor.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de Título de Eleitor
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Essencial para testar sistemas
                eleitorais e de cadastro de eleitores.
              </li>
              <li>
                Treinamento: Útil em simulações e exercícios relacionados ao
                processo eleitoral.
              </li>
              <li>
                Prototipagem: Permite criar exemplos realistas para
                demonstrações e mockups de aplicativos governamentais.
              </li>
              <li>
                Testes de validação: Ajuda a verificar a eficácia de algoritmos
                de validação de títulos de eleitor.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Nota: Os números gerados são apenas para fins de teste e não
              representam títulos de eleitor reais ou válidos.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de Título de Eleitor?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de Título de Eleitor cria números que seguem a estrutura
              oficial de um título de eleitor brasileiro:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>12 dígitos no total</li>
              <li>Os primeiros 8 dígitos representam a inscrição do eleitor</li>
              <li>Os próximos 2 dígitos representam a zona eleitoral</li>
              <li>Os últimos 2 dígitos são dígitos verificadores</li>
            </ul>
            <p className="mt-4">
              Embora os números gerados não sejam de eleitores reais, eles
              seguem todas as regras matemáticas de um título de eleitor válido.
              Isso torna esta ferramenta invaluável para desenvolvedores e
              profissionais de TI que precisam trabalhar com dados eleitorais em
              seus projetos, sem o risco de usar informações de cidadãos
              existentes.
            </p>
            <p className="mt-2">
              É importante ressaltar que este gerador é apenas para fins de
              teste e desenvolvimento. Para qualquer uso oficial ou legal,
              sempre use os canais oficiais da Justiça Eleitoral.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
