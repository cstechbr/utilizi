"use client";

import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

export default function InverterTexto() {
  const [text, setText] = useState("");
  const [invertedText, setInvertedText] = useState("");

  const handleInvert = () => {
    setInvertedText(text.split("").reverse().join(""));
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Inverter Texto"
        description="Inverte a ordem dos caracteres para brincadeiras, exercícios de programação e manipulação de texto. Digite ou cole uma frase e clique em Inverter."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3 className="text-lg font-bold mb-2">Digite o texto abaixo:</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite o texto aqui"
          className="w-full h-32 border rounded px-2 py-1 mb-4"
        />
        <button
          onClick={handleInvert}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Inverter
        </button>
        {invertedText && (
          <div className="mt-4">
            <h3 className="text-lg font-bold mb-2">Texto Invertido:</h3>
            <div className="w-full flex flex-col">
              <p className=" border rounded px-2 py-1">{invertedText}</p>
              <CopyToClipboard text={invertedText}>
                <button className="mt-2 bg-green-500 w-24 text-white px-4 py-2 rounded hover:bg-green-600">
                  Copiar
                </button>
              </CopyToClipboard>
            </div>
          </div>
        )}
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que inverter texto?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Inverter texto pode ser útil em várias situações:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>
                Criptografia simples: Uma forma básica de codificar mensagens.
              </li>
              <li>
                Jogos e quebra-cabeças: Criar desafios divertidos com palavras
                invertidas.
              </li>
              <li>
                Análise linguística: Estudar a estrutura das palavras de trás
                para frente.
              </li>
              <li>
                Design gráfico: Criar efeitos visuais interessantes com texto
                espelhado.
              </li>
              <li>Programação: Testar funções de manipulação de strings.</li>
              <li>
                Educação: Ajudar no aprendizado de leitura e escrita reversa.
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para usar o Inversor de Texto</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Experimente inverter frases famosas para criar novos
                significados.
              </li>
              <li>
                Use o inversor para criar nomes de usuário ou senhas únicas (mas
                lembre-se, para senhas reais, use um gerador de senhas seguro).
              </li>
              <li>
                Tente ler textos invertidos para melhorar suas habilidades de
                leitura reversa.
              </li>
              <li>
                Crie mensagens secretas simples invertendo o texto antes de
                enviá-lo.
              </li>
              <li>
                Use em jogos de palavras ou desafios linguísticos com amigos.
              </li>
            </ul>
            <p className="mt-4">
              Lembre-se de que o texto invertido mantém os espaços e a pontuação
              na mesma posição relativa, o que pode afetar a legibilidade de
              frases longas.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
