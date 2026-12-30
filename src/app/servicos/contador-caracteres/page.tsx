"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/header/page-header";

export default function ContadorCaracteres() {
  const [texto, setTexto] = useState("");

  const contagens = {
    caracteres: texto.length,
    caracteresSemEspacos: texto.replace(/\s/g, "").length,
    palavras: texto.trim() ? texto.trim().split(/\s+/).length : 0,
    espacos: texto.split(" ").length - 1,
    linhas: texto ? texto.split("\n").length : 0,
    vogais: (texto.match(/[aeiouáàâãéèêíìîóòôõúùûü]/gi) || []).length,
    numeros: (texto.match(/\d/g) || []).length,
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Contador de Caracteres"
        description="Conta caracteres, palavras, linhas, espaços, vogais e números para estudantes, redatores e equipes de conteúdo. Digite ou cole o texto para ver as contagens."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader></CardHeader>
          <CardContent className="space-y-4">
            <h5>Digite ou cole seu texto aqui:</h5>
            <Textarea
              placeholder="Digite ou cole seu texto aqui..."
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              className="min-h-[200px]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(contagens).map(([chave, valor]) => (
                <div
                  key={chave}
                  className="flex justify-between p-2 bg-muted rounded"
                >
                  <span className="font-medium capitalize">
                    {chave.replace(/([A-Z])/g, " $1").trim()}:
                  </span>
                  <span>{valor}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que contar caracteres é importante?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Contar caracteres, palavras e outros elementos textuais é uma
              tarefa comum em várias situações, como:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Redação de artigos com limite de palavras</li>
              <li>Otimização de textos para SEO</li>
              <li>Criação de conteúdo para redes sociais</li>
              <li>Análise de dados textuais</li>
              <li>Desenvolvimento de software e processamento de texto</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para Uso Eficiente</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Use a contagem de caracteres para manter seus tweets dentro do
                limite de 280 caracteres.
              </li>
              <li>
                Ao escrever meta descrições para SEO, mantenha-as entre 150-160
                caracteres para melhor exibição nos resultados de busca.
              </li>
              <li>
                Para títulos de e-mail, tente manter entre 30-50 caracteres para
                aumentar as taxas de abertura.
              </li>
              <li>
                Ao escrever artigos acadêmicos, use a contagem de palavras para
                garantir que você atenda aos requisitos de extensão.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
