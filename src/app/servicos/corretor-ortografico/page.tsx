"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/header/page-header";

interface Correction {
  message: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  context: {
    text: string;
    offset: number;
    length: number;
  };
}

export default function CorretorOrtografico() {
  const [texto, setTexto] = useState("");
  const [corrigindo, setCorrigindo] = useState(false);
  const [correcoes, setCorrecoes] = useState<Correction[]>([]);

  const verificarTexto = async () => {
    if (!texto) {
      toast.error("Texto vazio", {
        description: "Por favor, insira um texto para verificar.",
      });
      return;
    }

    if (texto.length > 30000) {
      toast.error("Texto muito longo", {
        description: "O texto não pode ter mais de 30.000 caracteres.",
      });
      return;
    }

    setCorrigindo(true);
    try {
      const response = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          text: texto,
          language: "pt-BR",
          enabledOnly: "false",
        }),
      });

      const data = await response.json();

      if (!response.ok || !Array.isArray(data.matches)) {
        throw new Error("Resposta inválida do serviço de correção.");
      }

      setCorrecoes(data.matches);

      if (data.matches.length === 0) {
        toast.success("Verificação concluída", {
          description: "Nenhum erro encontrado no texto!",
        });
      }
    } catch (error) {
      toast.error("Erro na verificação", {
        description:
          "Ocorreu um erro ao verificar o texto. Por favor, tente novamente.",
      });
    } finally {
      setCorrigindo(false);
    }
  };

  const aplicarCorrecao = (
    offset: number,
    length: number,
    replacement: string
  ) => {
    const novoTexto =
      texto.substring(0, offset) +
      replacement +
      texto.substring(offset + length);
    setTexto(novoTexto);

    // Remove a correção aplicada
    setCorrecoes([]);
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Corretor Ortográfico"
        description="Analisa textos em português do Brasil e sugere ajustes de ortografia e gramática. Cole até 30 mil caracteres, clique em Verificar Texto e escolha uma sugestão."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Português do Brasil</span>
              <span>{texto.length} / 30000 caracteres</span>
            </div>

            <Textarea
              placeholder="Cole seu texto aqui..."
              value={texto}
              onChange={(e) => {
                setTexto(e.target.value);
                setCorrecoes([]);
              }}
              className="min-h-[200px]"
            />

            <Button
              onClick={verificarTexto}
              disabled={corrigindo || !texto}
              className="w-full"
            >
              {corrigindo ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verificando...
                </>
              ) : (
                "Verificar Texto"
              )}
            </Button>

            {correcoes.length > 0 && (
              <div className="mt-6 space-y-4">
                <h3 className="font-medium">Sugestões de correção:</h3>
                {correcoes.map((correcao, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {correcao.message}
                    </p>
                    <div className="p-2 bg-muted rounded text-sm">
                      <span className="font-medium">Contexto: </span>
                      {correcao.context.text}
                    </div>
                    {correcao.replacements.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {correcao.replacements
                          .slice(0, 3)
                          .map((replacement, i) => (
                            <Button
                              key={i}
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                aplicarCorrecao(
                                  correcao.offset,
                                  correcao.length,
                                  replacement.value
                                )
                              }
                            >
                              {replacement.value}
                            </Button>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>A importância da correção ortográfica</CardTitle>
          </CardHeader>
          <CardContent>
            <p>A correção ortográfica é fundamental por várias razões:</p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Melhora a clareza e a compreensão do texto</li>
              <li>Aumenta a credibilidade do autor ou da empresa</li>
              <li>Evita mal-entendidos e interpretações errôneas</li>
              <li>É essencial para documentos formais e profissionais</li>
              <li>Melhora a experiência de leitura para o público</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para uma Escrita Correta</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Leia seu texto em voz alta para identificar erros e frases mal
                construídas.
              </li>
              <li>
                Utilize dicionários online confiáveis para verificar palavras
                sobre as quais você tem dúvidas.
              </li>
              <li>
                Preste atenção especial a palavras homófonas (som igual, escrita
                diferente) como "cessão" e "sessão".
              </li>
              <li>
                Revise seu texto mais de uma vez, focando em aspectos diferentes
                a cada revisão (ortografia, gramática, pontuação).
              </li>
              <li>
                Peça a outra pessoa para revisar seu texto, pois um novo olhar
                pode identificar erros que você não percebeu.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
