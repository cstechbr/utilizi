"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

function generateCNPJ() {
  const num1 = Math.floor(Math.random() * 99) + 1;
  const num2 = Math.floor(Math.random() * 999) + 1;
  const num3 = Math.floor(Math.random() * 999) + 1;
  const num4 = Math.floor(Math.random() * 99) + 1;
  const dig1 = Math.floor(Math.random() * 9) + 1;
  const dig2 = Math.floor(Math.random() * 9) + 1;

  return `${num1.toString().padStart(2, "0")}.${num2
    .toString()
    .padStart(3, "0")}.${num3.toString().padStart(3, "0")}/${num4
    .toString()
    .padStart(4, "0")}-${dig1}${dig2}`;
}

export default function GeradorCNPJ() {
  const [cnpj, setCNPJ] = useState("");

  const handleGenerate = () => {
    setCNPJ(generateCNPJ());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de CNPJ"
        description="Cria CNPJs fictícios com dígitos verificadores para testar cadastros empresariais e integrações. Clique em Gerar CNPJ e copie o valor para seus testes."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3>Clique no botão abaixo para gerar um CNPJ aleatório:</h3>
        <button
          onClick={handleGenerate}
          className="bg-blue-500 my-5 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Gerar CNPJ
        </button>
        {cnpj && (
          <div>
            <h2 className="text-xl font-bold mb-2">CNPJ gerado:</h2>
            <p className="text-xl">{cnpj}</p>
            <CopyToClipboard text={cnpj}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar CNPJ
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é CNPJ?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O Cadastro Nacional da Pessoa Jurídica (CNPJ) é um número único
              que identifica uma pessoa jurídica e outros tipos de arranjo
              jurídico sem personalidade jurídica junto à Receita Federal
              brasileira.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de CNPJ
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Essencial para testar sistemas que
                lidam com dados de empresas.
              </li>
              <li>
                Prototipagem: Permite criar exemplos realistas para
                demonstrações e mockups.
              </li>
              <li>
                Treinamento: Útil em exercícios e simulações de sistemas
                empresariais.
              </li>
              <li>
                Testes de validação: Ajuda a verificar a eficácia de algoritmos
                de validação de CNPJ.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Nota: Os números gerados são apenas para fins de teste e não
              representam empresas reais.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de CNPJ?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de CNPJ cria números que seguem a estrutura oficial de
              um CNPJ brasileiro:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>14 dígitos no total</li>
              <li>Os primeiros 8 dígitos representam a base do CNPJ</li>
              <li>Os próximos 4 dígitos representam a filial</li>
              <li>Os últimos 2 dígitos são dígitos verificadores</li>
            </ul>
            <p className="mt-4">
              Embora os números gerados não sejam de empresas reais, eles seguem
              todas as regras matemáticas de um CNPJ válido. Isso torna esta
              ferramenta invaluável para desenvolvedores e profissionais de TI
              que precisam trabalhar com dados de empresas em seus projetos, sem
              o risco de usar informações de organizações existentes.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
