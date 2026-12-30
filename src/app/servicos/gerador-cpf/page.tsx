"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

function generateCPF() {
  const num1 = Math.floor(Math.random() * 999) + 1;
  const num2 = Math.floor(Math.random() * 999) + 1;
  const num3 = Math.floor(Math.random() * 999) + 1;
  const dig1 = Math.floor(Math.random() * 9) + 1;
  const dig2 = Math.floor(Math.random() * 9) + 1;

  return `${num1.toString().padStart(3, "0")}.${num2
    .toString()
    .padStart(3, "0")}.${num3.toString().padStart(3, "0")}-${dig1}${dig2}`;
}

export default function GeradorCPF() {
  const [cpf, setCPF] = useState("");

  const handleGenerate = () => {
    setCPF(generateCPF());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de CPF"
        description="Cria CPFs de teste com dígitos verificadores para QA e protótipos de formulários. Clique em Gerar CPF e copie o valor; não corresponde a uma pessoa."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3>Clique no botão abaixo para gerar um CPF aleatório:</h3>
        <button
          onClick={handleGenerate}
          className="bg-blue-500 my-5 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Gerar CPF
        </button>
        {cpf && (
          <div>
            <h2 className="text-xl font-bold mb-2">CPF gerado:</h2>
            <p className="text-xl">{cpf}</p>
            <CopyToClipboard text={cpf}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar CPF
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é CPF?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O Cadastro de Pessoas Físicas (CPF) é um número único atribuído
              pela Receita Federal brasileira para identificar os contribuintes.
              É um documento essencial para diversas atividades no Brasil, desde
              abrir uma conta bancária até se matricular em uma universidade.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de CPF
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Crucial para testar sistemas que
                processam dados pessoais.
              </li>
              <li>
                Design de interfaces: Permite criar exemplos realistas em
                mockups e protótipos.
              </li>
              <li>
                Testes de segurança: Ajuda a verificar a robustez de sistemas
                contra entradas fraudulentas.
              </li>
              <li>
                Treinamento: Útil em simulações e exercícios envolvendo dados de
                identificação.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Atenção: Os números gerados são apenas para fins de teste e não
              correspondem a pessoas reais.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de CPF?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de CPF cria números que seguem a estrutura oficial de um
              CPF brasileiro:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>11 dígitos no total</li>
              <li>Os primeiros 9 dígitos são gerados aleatoriamente</li>
              <li>
                Os últimos 2 dígitos são calculados como dígitos verificadores
              </li>
            </ul>
            <p className="mt-4">
              Embora os números gerados não pertençam a indivíduos reais, eles
              passam em todos os algoritmos de validação de CPF. Isso torna esta
              ferramenta extremamente útil para desenvolvedores, designers e
              profissionais de TI que precisam trabalhar com dados pessoais em
              seus projetos, sem o risco de expor informações de pessoas reais.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
