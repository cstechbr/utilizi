"use client";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { useState } from "react";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function gerarCNH() {
  const base = Math.floor(Math.random() * 100000000)
    .toString()
    .padStart(9, "0");

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(base[i]) * (i + 2);
  }

  const dv1 = soma % 11;
  const digito1 = dv1 <= 9 ? dv1 : 0;

  soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number.parseInt(base[i]) * (9 - i);
  }
  soma += digito1 * 2;

  const dv2 = soma % 11;
  const digito2 = dv2 <= 9 ? dv2 : 0;

  return `${base}${digito1}${digito2}`;
}

export default function GeradorCNH() {
  const [cnh, setCNH] = useState("");

  const handleGerar = () => {
    setCNH(gerarCNH());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de CNH"
        description="Gera números fictícios no formato de CNH para testar validações em sistemas e protótipos. Clique em Gerar CNH e copie o resultado; não é um documento."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3>Clique no botão abaixo para gerar uma CNH aleatória:</h3>
        <button
          onClick={handleGerar}
          className="bg-blue-500 my-5 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Gerar CNH
        </button>
        {cnh && (
          <div>
            <h2 className="text-xl font-bold mb-2">CNH gerada:</h2>
            <p className="text-2xl">{cnh}</p>
            <CopyToClipboard text={cnh}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar CNH
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é CNH?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              A Carteira Nacional de Habilitação (CNH) é o documento oficial que
              atesta a aptidão de um cidadão para conduzir veículos automotores
              no Brasil. Cada CNH possui um número único de registro, que é
              utilizado para identificação do condutor.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de CNH
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Útil para testar sistemas que lidam
                com dados de CNH.
              </li>
              <li>
                Treinamento: Pode ser usado em simulações e exercícios de
                treinamento.
              </li>
              <li>
                Prototipagem: Ajuda designers a criar mockups realistas de
                aplicativos e formulários.
              </li>
              <li>
                Testes de segurança: Permite testar a robustez de sistemas
                contra entradas de dados inválidas.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Lembre-se: Os números gerados são apenas para fins de teste e não
              são válidos para uso oficial.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de CNH?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de CNH cria números aleatórios que seguem o formato
              padrão de uma CNH brasileira. Embora os números gerados não sejam
              oficialmente válidos, eles respeitam a estrutura básica de uma CNH
              real:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>11 dígitos no total</li>
              <li>Os primeiros 9 dígitos são gerados aleatoriamente</li>
              <li>
                Os últimos 2 dígitos são calculados como dígitos verificadores
              </li>
            </ul>
            <p className="mt-4">
              Este gerador é uma ferramenta valiosa para desenvolvedores,
              designers e profissionais de TI que precisam trabalhar com dados
              de CNH em seus projetos, sem comprometer informações reais de
              condutores.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
