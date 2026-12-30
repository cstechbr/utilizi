"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/header/page-header";

export default function TradutorBinario() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");

  const handleConvert = () => {
    if (mode === "encode") {
      setOutput(
        input
          .split("")
          .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
          .join(" ")
      );
    } else {
      setOutput(
        input
          .split(" ")
          .map((bin) => String.fromCharCode(Number.parseInt(bin, 2)))
          .join("")
      );
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <PageHeader
        title="Tradutor de Código Binário"
        description="Codifica texto em binário ou decodifica sequências binárias para estudantes e curiosos de computação. Escolha o modo, insira o conteúdo e clique em Converter."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Escolha o modo:</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={mode} onValueChange={setMode} className="flex">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="encode" id="encode" />
                <Label htmlFor="encode">Codificar</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="decode" id="decode" />
                <Label htmlFor="decode">Decodificar</Label>
              </div>
            </RadioGroup>

            <Textarea
              placeholder={
                mode === "encode"
                  ? "Digite o texto para codificar"
                  : "Digite o código binário para decodificar"
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <Button onClick={handleConvert}>Converter</Button>

            {output && (
              <Textarea value={output} readOnly placeholder="Resultado" />
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é código binário?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O código binário é um sistema de representação de dados que usa
              apenas dois dígitos: 0 e 1. É a linguagem fundamental dos
              computadores e sistemas digitais.
            </p>
            <h3 className="font-semibold mt-4">
              Importância do código binário:
            </h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Base da computação digital</li>
              <li>Armazenamento eficiente de dados</li>
              <li>Transmissão de informações em sistemas de comunicação</li>
              <li>Fundamento para criptografia e segurança de dados</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como usar o Tradutor Binário</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Escolha entre "Codificar" (texto para binário) ou "Decodificar"
                (binário para texto).
              </li>
              <li>Digite o texto ou código binário no campo de entrada.</li>
              <li>Clique em "Converter" para ver o resultado.</li>
              <li>
                O resultado aparecerá no campo abaixo, pronto para ser copiado
                ou utilizado.
              </li>
            </ol>
            <p className="mt-4">
              Dica: Ao decodificar, certifique-se de que cada byte (8 dígitos)
              esteja separado por um espaço para uma conversão precisa.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
