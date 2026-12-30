"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

export default function GeradorNumerosAleatorios() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [quantidade, setQuantidade] = useState(1);
  const [numerosGerados, setNumerosGerados] = useState<number[]>([]);

  const gerarNumeros = () => {
    const novosNumeros = [];
    for (let i = 0; i < quantidade; i++) {
      novosNumeros.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    setNumerosGerados(novosNumeros);
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de Números Aleatórios"
        description="Sorteia números inteiros para professores, organizadores de sorteios e equipes de QA. Informe mínimo, máximo e quantidade; depois clique em Gerar Números."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Valor mínimo:</label>
            <input
              type="number"
              value={min}
              onChange={(e) => setMin(Number.parseInt(e.target.value))}
              className="border rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block mb-2">Valor máximo:</label>
            <input
              type="number"
              value={max}
              onChange={(e) => setMax(Number.parseInt(e.target.value))}
              className="border rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block mb-2">Quantidade de números:</label>
            <input
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(Number.parseInt(e.target.value))}
              className="border rounded px-2 py-1"
              min="1"
            />
          </div>
          <button
            onClick={gerarNumeros}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Gerar Números
          </button>
          {numerosGerados.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-2">Números gerados:</h2>
              <p className="text-2xl">{numerosGerados.join(", ")}</p>
              <CopyToClipboard text={numerosGerados.join(", ")}>
                <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                  Copiar Números
                </button>
              </CopyToClipboard>
            </div>
          )}
        </div>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Importância dos Números Aleatórios</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Os números aleatórios têm uma ampla gama de aplicações em várias
              áreas:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>
                Criptografia e Segurança: Usados para gerar chaves e senhas
                seguras.
              </li>
              <li>
                Simulações Científicas: Essenciais em modelos estatísticos e
                simulações de Monte Carlo.
              </li>
              <li>
                Jogos e Sorteios: Fundamentais para criar experiências
                imprevisíveis e justas.
              </li>
              <li>
                Amostragem Estatística: Ajudam a selecionar amostras
                representativas em pesquisas.
              </li>
              <li>
                Testes de Software: Úteis para gerar dados de teste variados e
                imprevisíveis.
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como Usar o Gerador de Números Aleatórios</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2">
              <li>Defina o valor mínimo desejado no campo "Valor mínimo".</li>
              <li>Escolha o valor máximo no campo "Valor máximo".</li>
              <li>
                Especifique quantos números você quer gerar em "Quantidade de
                números".
              </li>
              <li>
                Clique no botão "Gerar Números" para obter seus números
                aleatórios.
              </li>
              <li>
                Use o botão "Copiar Números" para copiar os resultados para a
                área de transferência.
              </li>
            </ol>
            <p className="mt-4">
              Este gerador usa um algoritmo pseudoaleatório para criar números.
              Embora adequado para muitas aplicações, para usos que exigem
              aleatoriedade criptográfica, considere usar geradores mais
              especializados.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
