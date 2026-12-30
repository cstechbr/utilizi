"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

function generateRG() {
  const num1 = Math.floor(Math.random() * 99) + 1;
  const num2 = Math.floor(Math.random() * 999) + 1;
  const num3 = Math.floor(Math.random() * 999) + 1;
  const dig = Math.floor(Math.random() * 9) + 1;

  return `${num1.toString().padStart(2, "0")}.${num2
    .toString()
    .padStart(3, "0")}.${num3.toString().padStart(3, "0")}-${dig}`;
}

export default function GeradorRG() {
  const [rg, setRG] = useState("");

  const handleGenerate = () => {
    setRG(generateRG());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de RG"
        description="Gera números fictícios no formato de RG para desenvolvedores testarem cadastros e protótipos. Clique em Gerar RG e copie o resultado; não use como identidade real."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3>Clique no botão abaixo para gerar um RG aleatório:</h3>
        <button
          onClick={handleGenerate}
          className="bg-blue-500 my-5 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Gerar RG
        </button>
        {rg && (
          <div>
            <h2 className="text-xl font-bold mb-2">RG gerado:</h2>
            <p className="text-xl">{rg}</p>
            <CopyToClipboard text={rg}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar RG
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é RG?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O Registro Geral (RG) é um documento de identificação brasileiro
              emitido pelas Secretarias de Segurança Pública dos estados. Cada
              RG possui um número único que serve como identificação do cidadão.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de RG
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Crucial para testar sistemas que
                processam dados de identificação.
              </li>
              <li>
                Design de interfaces: Permite criar exemplos realistas em
                mockups e protótipos de formulários.
              </li>
              <li>
                Testes de segurança: Ajuda a verificar a robustez de sistemas
                contra entradas fraudulentas.
              </li>
              <li>
                Treinamento: Útil em simulações e exercícios envolvendo cadastro
                de pessoas.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Atenção: Os números gerados são apenas para fins de teste e não
              correspondem a documentos reais.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de RG?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de RG cria números que seguem a estrutura típica de um
              RG brasileiro:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>Geralmente composto por 9 dígitos</li>
              <li>Os primeiros 8 dígitos são gerados aleatoriamente</li>
              <li>O último dígito é um dígito verificador</li>
            </ul>
            <p className="mt-4">
              Embora os números gerados não sejam de documentos reais, eles
              seguem o formato padrão de um RG. Isso torna esta ferramenta
              invaluável para desenvolvedores, designers e profissionais de TI
              que precisam trabalhar com dados de identificação em seus
              projetos, sem o risco de usar informações de pessoas reais.
            </p>
            <p className="mt-2">
              É importante lembrar que o formato do RG pode variar ligeiramente
              entre os estados brasileiros, mas este gerador fornece uma
              estrutura genérica amplamente reconhecível e útil para a maioria
              dos propósitos de teste e desenvolvimento.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
