"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ServiceTemplate } from "@/components/service-template";
import { PageHeader } from "@/components/header/page-header";

export default function LoremIpsumPage() {
  const [paragraphs, setParagraphs] = useState(3);
  const [wordsPerParagraph, setWordsPerParagraph] = useState(50);
  const [includeHtml, setIncludeHtml] = useState(false);
  const [result, setResult] = useState("");

  const generateLoremIpsum = () => {
    const loremIpsumWords = [
      "lorem",
      "ipsum",
      "dolor",
      "sit",
      "amet",
      "consectetur",
      "adipiscing",
      "elit",
      "sed",
      "do",
      "eiusmod",
      "tempor",
      "incididunt",
      "ut",
      "labore",
      "et",
      "dolore",
      "magna",
      "aliqua",
      "enim",
      "ad",
      "minim",
      "veniam",
      "quis",
      "nostrud",
      "exercitation",
      "ullamco",
      "laboris",
      "nisi",
      "ut",
      "aliquip",
      "ex",
      "ea",
      "commodo",
      "consequat",
      "duis",
      "aute",
      "irure",
      "dolor",
      "in",
      "reprehenderit",
      "in",
      "voluptate",
      "velit",
      "esse",
      "cillum",
      "dolore",
      "eu",
      "fugiat",
      "nulla",
      "pariatur",
      "excepteur",
      "sint",
      "occaecat",
      "cupidatat",
      "non",
      "proident",
      "sunt",
      "in",
      "culpa",
      "qui",
      "officia",
      "deserunt",
      "mollit",
      "anim",
      "id",
      "est",
      "laborum",
    ];

    let text = "";

    for (let i = 0; i < paragraphs; i++) {
      let paragraph = "";

      for (let j = 0; j < wordsPerParagraph; j++) {
        const randomIndex = Math.floor(Math.random() * loremIpsumWords.length);

        // Capitalize first word of paragraph
        if (j === 0) {
          paragraph +=
            loremIpsumWords[randomIndex].charAt(0).toUpperCase() +
            loremIpsumWords[randomIndex].slice(1);
        } else {
          paragraph += loremIpsumWords[randomIndex];
        }

        // Add space or period
        if (j === wordsPerParagraph - 1) {
          paragraph += ".";
        } else if ((j + 1) % 8 === 0) {
          paragraph += ". ";
        } else {
          paragraph += " ";
        }
      }

      if (includeHtml) {
        text += `<p>${paragraph}</p>${i < paragraphs - 1 ? "\n\n" : ""}`;
      } else {
        text += `${paragraph}${i < paragraphs - 1 ? "\n\n" : ""}`;
      }
    }

    setResult(text);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast.success("Texto copiado para a área de transferência!");
  };

  return (
    <div>
      <PageHeader
        title="Gerador de Lorem Ipsum"
        description="Cria texto de preenchimento para designers e desenvolvedores testarem layouts. Defina parágrafos, palavras por parágrafo e opção HTML; depois clique em Gerar."
        showBackButton={true}
      />
      <ServiceTemplate
        title=""
        description=""
        instructions="Ajuste o número de parágrafos e palavras por parágrafo, e escolha se deseja incluir tags HTML. Clique em 'Gerar' para criar seu texto Lorem Ipsum."
        examples={
          <div>
            <p className="mb-2 font-medium">Exemplo de uso:</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        }
        faqs={[
          {
            question: "O que é Lorem Ipsum?",
            answer:
              "Lorem Ipsum é um texto modelo da indústria tipográfica e de impressão. O Lorem Ipsum tem sido o texto padrão da indústria desde o século XVI, quando um impressor desconhecido pegou uma bandeja de tipos e os embaralhou para fazer um livro de modelos de tipos.",
          },
          {
            question: "Por que usar Lorem Ipsum?",
            answer:
              "É utilizado porque tem uma distribuição normal de letras, ao contrário de 'Conteúdo aqui, conteúdo aqui', fazendo com que tenha uma aparência similar a de um texto legível.",
          },
          {
            question: "Posso usar o Lorem Ipsum em meus projetos?",
            answer:
              "Sim, o Lorem Ipsum é amplamente utilizado em design gráfico, web design, e outros projetos criativos como um texto de preenchimento para demonstrar o layout visual antes do conteúdo final estar disponível.",
          },
        ]}
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Número de parágrafos: {paragraphs}</Label>
            <Slider
              value={[paragraphs]}
              min={1}
              max={10}
              step={1}
              onValueChange={(value) => setParagraphs(value[0])}
            />
          </div>

          <div className="space-y-2">
            <Label>Palavras por parágrafo: {wordsPerParagraph}</Label>
            <Slider
              value={[wordsPerParagraph]}
              min={10}
              max={100}
              step={5}
              onValueChange={(value) => setWordsPerParagraph(value[0])}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="includeHtml"
              checked={includeHtml}
              onCheckedChange={(checked) => setIncludeHtml(checked as boolean)}
            />
            <Label htmlFor="includeHtml">Incluir tags HTML (parágrafos)</Label>
          </div>

          <Button onClick={generateLoremIpsum} className="w-full">
            Gerar Lorem Ipsum
          </Button>

          {result && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Resultado:</Label>
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copiar
                </Button>
              </div>
              <Textarea value={result} readOnly className="min-h-[200px]" />
            </div>
          )}
        </div>
      </ServiceTemplate>
    </div>
  );
}
