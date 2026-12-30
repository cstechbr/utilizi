"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Copy } from "lucide-react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { PageHeader } from "@/components/header/page-header";

export default function RemoverAcentos() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const removeAccents = (str: string) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  const handleRemoveAccents = () => {
    setOutput(removeAccents(input));
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <PageHeader
        title="Remover Acentos"
        description="Retira sinais diacríticos sem apagar pontuação, útil para sistemas que exigem texto sem acentos. Cole o conteúdo e clique em Remover Acentos para copiar o resultado."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Remover Acentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Digite o texto com acentos"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <Button onClick={handleRemoveAccents}>Remover Acentos</Button>
            {output && (
              <div>
                <Textarea
                  value={output}
                  readOnly
                  placeholder="Texto sem acentos"
                />
                <CopyToClipboard text={output}>
                  <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2">
                    Copiar Texto <Copy size={14} />
                  </button>
                </CopyToClipboard>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que remover acentos?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              A remoção de acentos é uma ferramenta útil em várias situações:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Compatibilidade com sistemas que não suportam caracteres
                acentuados
              </li>
              <li>Melhoria da pesquisa em bancos de dados</li>
              <li>Normalização de textos para comparação</li>
              <li>
                Preparação de textos para processamento de linguagem natural
              </li>
              <li>Criação de URLs amigáveis</li>
            </ul>
            <p className="mt-4">
              Esta ferramenta ajuda a simplificar textos mantendo sua
              legibilidade, especialmente útil em ambientes digitais onde
              acentos podem causar problemas de codificação.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como funciona?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O processo de remoção de acentos envolve dois passos principais:
            </p>
            <ol className="list-decimal list-inside mt-4 space-y-2">
              <li>
                Normalização do texto usando o método{" "}
                <code>normalize("NFD")</code>, que separa os caracteres base de
                seus acentos.
              </li>
              <li>
                Remoção dos caracteres de acentuação usando uma expressão
                regular.
              </li>
            </ol>
            <p className="mt-4">
              Este método preserva a estrutura básica do texto, removendo apenas
              os acentos e mantendo a legibilidade para falantes da língua
              original.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
