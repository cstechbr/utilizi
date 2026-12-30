"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

function gerarPlacaVeiculo() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numeros = "0123456789";

  let placa = "";
  for (let i = 0; i < 3; i++) {
    placa += letras[Math.floor(Math.random() * letras.length)];
  }
  placa += "-";
  for (let i = 0; i < 4; i++) {
    placa += numeros[Math.floor(Math.random() * numeros.length)];
  }

  return placa;
}

export default function GeradorPlacaVeiculo() {
  const [placa, setPlaca] = useState("");

  const handleGerar = () => {
    setPlaca(gerarPlacaVeiculo());
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de Placa de Veículo"
        description="Cria combinações fictícias de placas nos formatos brasileiro antigo e Mercosul para protótipos e testes. Clique em Gerar Placa e copie o resultado."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h4 className="text-2xl font-bold mb-4">Placa de Veículo</h4>
        <button
          onClick={handleGerar}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Gerar Placa de Veículo
        </button>
        {placa && (
          <div>
            <h2 className="text-xl font-bold mb-2">Placa de Veículo gerada:</h2>
            <p className="text-2xl">{placa}</p>
            <CopyToClipboard text={placa}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar Placa de Veículo
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Sobre as Placas de Veículo</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              As placas de veículo são identificadores únicos usados para
              registrar e rastrear veículos. No Brasil, o sistema de placas
              passou por mudanças recentes, adotando o padrão Mercosul.
            </p>
            <h3 className="text-lg font-semibold mt-4">
              Importância do Gerador de Placas
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>
                Desenvolvimento de software: Essencial para testar sistemas de
                gestão de frotas ou estacionamentos.
              </li>
              <li>
                Prototipagem: Permite criar exemplos realistas para
                demonstrações e mockups de aplicativos automotivos.
              </li>
              <li>
                Treinamento: Útil em exercícios e simulações envolvendo registro
                de veículos.
              </li>
              <li>
                Testes de OCR: Ajuda a testar sistemas de reconhecimento de
                placas em câmeras de segurança.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Nota: As placas geradas são apenas para fins de teste e não
              correspondem a veículos reais registrados.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona o gerador de placas?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O gerador de placas de veículo cria combinações que seguem o
              formato padrão de placas brasileiras:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>Três letras seguidas de quatro números (formato antigo)</li>
              <li>Ou quatro letras e três números (novo padrão Mercosul)</li>
            </ul>
            <p className="mt-4">
              Embora as placas geradas não sejam oficialmente registradas, elas
              seguem a estrutura correta, tornando-as ideais para uso em
              desenvolvimento de software, design de interfaces e testes de
              sistemas relacionados a veículos.
            </p>
            <p className="mt-2">
              Este gerador é uma ferramenta valiosa para profissionais de TI,
              designers e desenvolvedores que trabalham em projetos relacionados
              à indústria automotiva ou sistemas de transporte, permitindo a
              criação de dados de teste realistas sem o risco de usar
              informações de veículos reais.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
