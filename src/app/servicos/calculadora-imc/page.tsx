"use client";

import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { IMaskInput } from "react-imask";

interface IMCCategory {
  range: [number, number];
  label: string;
  description: string;
  color: string;
}

const imcCategories: IMCCategory[] = [
  {
    range: [0, 18.5],
    label: "Abaixo do normal",
    description:
      "Procure um médico. Algumas pessoas têm um baixo peso por características do seu organismo e tudo bem. Outras podem estar enfrentando problemas, como a desnutrição. É preciso saber qual é o caso.",
    color: "text-yellow-500",
  },
  {
    range: [18.6, 24.9],
    label: "Normal",
    description:
      "Que bom que você está com o peso normal! E o melhor jeito de continuar assim é mantendo um estilo de vida ativo e uma alimentação equilibrada.",
    color: "text-green-500",
  },
  {
    range: [25.0, 29.9],
    label: "Sobrepeso",
    description:
      "Ele é, na verdade, uma pré-obesidade e muitas pessoas nessa faixa já apresentam doenças associadas, como diabetes e hipertensão. Importante rever hábitos e buscar ajuda antes de, por uma série de fatores, entrar na faixa da obesidade pra valer.",
    color: "text-yellow-500",
  },
  {
    range: [30.0, 34.9],
    label: "Obesidade grau I",
    description:
      "Sinal de alerta! Chegou na hora de se cuidar, mesmo que seus exames sejam normais. Vamos dar início a mudanças hoje! Cuide de sua alimentação. Você precisa iniciar um acompanhamento com nutricionista e/ou endocrinologista.",
    color: "text-orange-500",
  },
  {
    range: [35.0, 39.9],
    label: "Obesidade grau II",
    description:
      "Mesmo que seus exames aparentem estar normais, é hora de se cuidar, iniciando mudanças no estilo de vida com o acompanhamento próximo de profissionais de saúde.",
    color: "text-red-500",
  },
  {
    range: [40.0, Number.POSITIVE_INFINITY],
    label: "Obesidade grau III",
    description:
      "Aqui o sinal é vermelho, com forte probabilidade de já existirem doenças muito graves associadas. O tratamento deve ser ainda mais urgente.",
    color: "text-red-700",
  },
];

export default function CalculadoraIMC() {
  const [tipo, setTipo] = useState("adulto");
  const [sexo, setSexo] = useState("homem");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState<number | null>(null);
  const [categoria, setCategoria] = useState<IMCCategory | null>(null);

  const calcularIMC = () => {
    if (peso && altura) {
      const pesoNum = Number.parseFloat(peso);
      const alturaNum = Number.parseFloat(altura.replace(",", "."));
      const imc = pesoNum / (alturaNum * alturaNum);
      setResultado(imc);

      const cat = imcCategories.find(
        (c) => imc >= c.range[0] && imc <= c.range[1]
      );
      setCategoria(cat || null);
    } else {
      setResultado(null);
      setCategoria(null);
    }
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Calculadora de IMC"
        description="Calcula o Índice de Massa Corporal a partir de peso e altura para adultos que buscam uma estimativa inicial. Informe as medidas e clique em Calcular IMC."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Selecione:</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="crianca">Criança</option>
              <option value="adulto">Adulto (Acima de 19 anos)</option>
            </select>
          </div>
          <div>
            <label className="block mb-2">Sexo:</label>
            <select
              value={sexo}
              onChange={(e) => setSexo(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="homem">Homem</option>
              <option value="mulher">Mulher</option>
            </select>
          </div>
          <div>
            <label className="block mb-2">Peso (kg):</label>
            <input
              type="number"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              className="border rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block mb-2">Altura (m):</label>
            <IMaskInput
              mask="0,00"
              value={altura}
              onAccept={(value) => setAltura(value)}
              placeholder="1,70"
              className="border rounded px-2 py-1"
            />
          </div>
          <button
            onClick={calcularIMC}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calcular IMC
          </button>
          {resultado !== null && (
            <div>
              <p className="text-xl font-bold">
                Seu IMC é: {resultado.toFixed(2)}
              </p>
              {categoria && (
                <div className={`mt-4 p-4 border rounded ${categoria.color}`}>
                  <h2 className="text-lg font-bold">{categoria.label}</h2>
                  <p>{categoria.description}</p>
                </div>
              )}
            </div>
          )}
        </div>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é o IMC?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O Índice de Massa Corporal (IMC) é uma medida internacional usada
              para calcular se uma pessoa está no peso ideal. Desenvolvido pelo
              polímata Lambert Quételet no fim do século XIX, trata-se de um
              método fácil e rápido para a avaliação do nível de gordura de cada
              pessoa.
            </p>
            <p className="mt-4">
              O IMC é determinado pela divisão da massa do indivíduo pelo
              quadrado de sua altura, onde a massa está em quilogramas e a
              altura está em metros.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Importância do IMC</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O IMC é uma ferramenta valiosa para avaliar a composição corporal
              e os riscos associados ao peso. No entanto, é importante lembrar
              que o IMC tem limitações:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Não diferencia entre massa muscular e gordura</li>
              <li>Não considera a distribuição da gordura corporal</li>
              <li>
                Pode não ser preciso para atletas, idosos ou pessoas com alta
                massa muscular
              </li>
            </ul>
            <p className="mt-4">
              Por isso, o IMC deve ser usado em conjunto com outras medidas e
              avaliações para uma compreensão completa da saúde de um indivíduo.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
