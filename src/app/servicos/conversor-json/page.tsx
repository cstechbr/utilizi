"use client";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

export default function ConverterJSON() {
  const [text, setText] = useState("");
  const [jsonResult, setJsonResult] = useState("");
  const [error, setError] = useState("");

  const handleConvert = () => {
    try {
      // Tenta converter o texto para um objeto JavaScript
      const obj = eval("(" + text + ")");
      // Converte o objeto JavaScript para uma string JSON formatada
      const jsonString = JSON.stringify(obj, null, 2);
      setJsonResult(jsonString);
      setError("");
    } catch (error) {
      setError(
        "Erro ao converter para JSON. Verifique se o texto está no formato correto."
      );
      setJsonResult("");
    }
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Converter dados para o formato JSON"
        description="Formata um objeto JavaScript como JSON para desenvolvedores e estudantes. Cole um objeto de teste confiável, clique em Converter para JSON e copie o resultado."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <h3 className="text-lg font-bold mb-2">Digite os dados abaixo:</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite o texto aqui (ex: {nome: 'João', idade: 30})"
          className="w-full h-32 border rounded px-2 py-1 mb-4"
        />
        <button
          onClick={handleConvert}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Converter para JSON
        </button>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {jsonResult && (
          <div>
            <h2 className="text-xl font-bold mb-2">Resultado JSON:</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-x-auto">
              {jsonResult}
            </pre>
            <CopyToClipboard text={jsonResult}>
              <button className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Copiar JSON
              </button>
            </CopyToClipboard>
          </div>
        )}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>O que é JSON?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              JSON (JavaScript Object Notation) é um formato leve de troca de
              dados. É fácil para humanos ler e escrever e fácil para máquinas
              analisar e gerar. JSON é um formato de texto que é completamente
              independente de linguagem, mas usa convenções familiares aos
              programadores de linguagens da família C, incluindo C, C++, C#,
              Java, JavaScript, Perl, Python e muitas outras.
            </p>
            <p className="mt-4">
              Essas propriedades fazem do JSON uma linguagem ideal de troca de
              dados.
            </p>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Usos Comuns do JSON</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>Transmissão de dados em aplicações web (ex: AJAX)</li>
              <li>Configuração de aplicações</li>
              <li>Armazenamento de dados estruturados</li>
              <li>Serialização e desserialização de dados estruturados</li>
              <li>
                Intercâmbio de dados entre diferentes linguagens de programação
              </li>
            </ul>
            <p className="mt-4">
              O JSON é amplamente utilizado em desenvolvimento web moderno e é
              suportado por praticamente todas as linguagens de programação
              através de bibliotecas ou funções nativas.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
