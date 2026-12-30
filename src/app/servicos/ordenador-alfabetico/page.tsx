"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { PageHeader } from "@/components/header/page-header";

export default function OrdenadorAlfabetico() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");
  const [ordem, setOrdem] = useState("asc");
  const [ignorarAcentos, setIgnorarAcentos] = useState(true);
  const [separador, setSeparador] = useState("\n");

  const ordenar = () => {
    const itens = texto.split(separador).filter((item) => item.trim() !== "");

    const compararStrings = (a: string, b: string) => {
      if (ignorarAcentos) {
        a = a.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        b = b.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      }
      return ordem === "asc" ? a.localeCompare(b) : b.localeCompare(a);
    };

    const itensOrdenados = itens.sort(compararStrings);
    setResultado(itensOrdenados.join(separador));
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Ordenador Alfabético"
        description="Organiza listas de estudantes, contatos ou dados em ordem crescente ou decrescente. Cole itens separados por linha ou vírgula, escolha as opções e clique em Ordenar."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="space-y-4 pt-4">
            <div>
              <Label htmlFor="texto">Texto para ordenar:</Label>
              <h5 className="text-xs text-gray-500 italic mb-1">
                separe os itens por vírgula
              </h5>
              <Textarea
                id="texto"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Digite ou cole o texto aqui"
                className="min-h-[200px]"
              />
            </div>

            <div className="space-y-2">
              <Label>Separador:</Label>
              <RadioGroup
                value={separador}
                onValueChange={setSeparador}
                className="flex "
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="\n" id="quebra-linha" />
                  <Label htmlFor="quebra-linha">Quebra de linha</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="," id="virgula" />
                  <Label htmlFor="virgula">Vírgula</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Ordem:</Label>
              <RadioGroup
                value={ordem}
                onValueChange={setOrdem}
                className="flex"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="asc" id="asc" />
                  <Label htmlFor="asc">Crescente (A-Z)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="desc" id="desc" />
                  <Label htmlFor="desc">Decrescente (Z-A)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="ignorarAcentos"
                checked={ignorarAcentos}
                onCheckedChange={(checked) =>
                  setIgnorarAcentos(checked as boolean)
                }
              />
              <Label htmlFor="ignorarAcentos">Ignorar acentos</Label>
            </div>

            <Button onClick={ordenar} className="w-full">
              Ordenar
            </Button>

            {resultado && (
              <div className="space-y-2">
                <Label>Resultado:</Label>
                <Textarea
                  value={resultado}
                  readOnly
                  className="min-h-[200px]"
                />
                <CopyToClipboard text={resultado}>
                  <Button
                    variant="secondary"
                    className="w-full bg-green-600 hover:bg-green-800 text-white"
                  >
                    Copiar Resultado
                  </Button>
                </CopyToClipboard>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que usar um Ordenador Alfabético?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              A ordenação alfabética é uma ferramenta útil em várias situações:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>Organização de listas de nomes, produtos ou itens.</li>
              <li>Preparação de índices para livros ou documentos.</li>
              <li>Classificação de dados para análise e pesquisa.</li>
              <li>Melhoria da navegabilidade em menus e diretórios.</li>
              <li>
                Padronização de informações em relatórios e apresentações.
              </li>
              <li>Facilitação da busca em grandes conjuntos de dados.</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para usar o Ordenador Alfabético</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Para listas longas, use quebras de linha para melhor
                visualização.
              </li>
              <li>
                Ao ordenar nomes, considere colocar o sobrenome primeiro para
                uma ordenação mais eficiente.
              </li>
              <li>
                Use a opção de ignorar acentos para uma ordenação mais
                inclusiva, especialmente útil para textos em português.
              </li>
              <li>
                Para criar um índice, ordene os itens e depois adicione letras
                ou números de seção.
              </li>
              <li>
                Ao ordenar dados numéricos, certifique-se de que estão no
                formato de texto para evitar problemas de ordenação.
              </li>
              <li>
                Experimente ambas as ordens (crescente e decrescente) para ver
                qual se adequa melhor ao seu propósito.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
