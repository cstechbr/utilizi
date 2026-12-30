"use client";

import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { IMaskInput } from "react-imask";

export default function CalculadoraPorcentagem() {
  const [valor, setValor] = useState("");
  const [porcentagem, setPorcentagem] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularPorcentagem = () => {
    if (valor && porcentagem) {
      const valorNum = Number.parseFloat(valor.replace(",", "."));
      const porcentagemNum = Number.parseFloat(porcentagem.replace(",", "."));
      const result = (valorNum * porcentagemNum) / 100;
      setResultado(`${porcentagemNum}% de ${valorNum} é ${result.toFixed(2)}`);
    } else {
      setResultado("Por favor, preencha todos os campos.");
    }
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Calculadora de Porcentagem"
        description="Calcula quanto uma porcentagem representa de um valor, útil para estudantes, compras e orçamentos. Informe o valor e a porcentagem e clique em Calcular."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Valor:</label>
            <IMaskInput
              mask={Number}
              scale={2}
              thousandsSeparator="."
              radix=","
              value={valor}
              onAccept={(value) => setValor(value)}
              placeholder="100,00"
              className="border rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block mb-2">Porcentagem:</label>
            <IMaskInput
              mask={Number}
              scale={2}
              radix=","
              value={porcentagem}
              onAccept={(value) => setPorcentagem(value)}
              placeholder="10,00"
              className="border rounded px-2 py-1"
            />
          </div>
          <button
            onClick={calcularPorcentagem}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calcular Porcentagem
          </button>
          {resultado && <p className="text-xl font-bold">{resultado}</p>}
        </div>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que são porcentagens?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Porcentagem, também escrita como percentagem, é uma forma de
              expressar uma proporção ou uma razão como uma fração de 100. É
              amplamente utilizada em matemática, finanças, estatísticas e na
              vida cotidiana.
            </p>
            <p className="mt-4">
              O símbolo de porcentagem (%) literalmente significa "por cento" ou
              "por 100". Por exemplo, 50% é o mesmo que 50/100 ou 0,5.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Usos Comuns de Porcentagens</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>Cálculo de descontos em compras</li>
              <li>Análise de dados estatísticos</li>
              <li>Cálculo de juros em investimentos ou empréstimos</li>
              <li>Avaliação de progresso ou crescimento</li>
              <li>Comparação de valores relativos</li>
            </ul>
            <p className="mt-4">
              Entender e calcular porcentagens é uma habilidade essencial em
              muitas áreas, desde finanças pessoais até análises de negócios e
              ciência de dados.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
