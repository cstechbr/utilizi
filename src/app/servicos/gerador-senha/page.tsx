"use client";

import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function GeradorSenhas() {
  const [tamanho, setTamanho] = useState(12);
  const [incluirMaiusculas, setIncluirMaiusculas] = useState(true);
  const [incluirMinusculas, setIncluirMinusculas] = useState(true);
  const [incluirNumeros, setIncluirNumeros] = useState(true);
  const [incluirEspeciais, setIncluirEspeciais] = useState(true);
  const [quantidadeSenhas, setQuantidadeSenhas] = useState(1);
  const [senhasGeradas, setSenhasGeradas] = useState<string[]>([]);

  const gerarSenha = () => {
    const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const especiais = "!@#$%&*()-+.,;?{[}]^><:";

    let caracteres = "";
    if (incluirMaiusculas) caracteres += maiusculas;
    if (incluirMinusculas) caracteres += minusculas;
    if (incluirNumeros) caracteres += numeros;
    if (incluirEspeciais) caracteres += especiais;

    const senhas = [];
    for (let i = 0; i < quantidadeSenhas; i++) {
      let senha = "";
      for (let j = 0; j < tamanho; j++) {
        senha += caracteres.charAt(
          Math.floor(Math.random() * caracteres.length)
        );
      }
      senhas.push(senha);
    }

    setSenhasGeradas(senhas);
  };

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de Senhas"
        description="Cria combinações de senha para contas de teste e uso cotidiano. Escolha tamanho, quantidade e tipos de caracteres; gere e copie. Evite usar para contas críticas."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Tamanho da senha (máx. 32):</label>
            <input
              type="number"
              value={tamanho}
              onChange={(e) =>
                setTamanho(Math.min(32, Number.parseInt(e.target.value)))
              }
              className="border rounded px-2 py-1"
              min="1"
              max="32"
            />
          </div>
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={incluirMaiusculas}
                onChange={(e) => setIncluirMaiusculas(e.target.checked)}
                className="mr-2"
              />
              Incluir letras maiúsculas
            </label>
          </div>
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={incluirMinusculas}
                onChange={(e) => setIncluirMinusculas(e.target.checked)}
                className="mr-2"
              />
              Incluir letras minúsculas
            </label>
          </div>
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={incluirNumeros}
                onChange={(e) => setIncluirNumeros(e.target.checked)}
                className="mr-2"
              />
              Incluir números
            </label>
          </div>
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={incluirEspeciais}
                onChange={(e) => setIncluirEspeciais(e.target.checked)}
                className="mr-2"
              />
              Incluir caracteres especiais
            </label>
          </div>
          <div>
            <label className="block mb-2">Número de senhas geradas:</label>
            <input
              type="number"
              value={quantidadeSenhas}
              onChange={(e) =>
                setQuantidadeSenhas(Number.parseInt(e.target.value))
              }
              className="border rounded px-2 py-1"
              min="1"
            />
          </div>
          <button
            onClick={gerarSenha}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Gerar Senha(s)
          </button>
          {senhasGeradas.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-2">Senhas geradas:</h2>
              <ul className="list-none list-inside">
                {senhasGeradas.map((senha, index) => (
                  <li key={index} className="list-none">
                    {senha}
                  </li>
                ))}
              </ul>
              <button
                onClick={() =>
                  navigator.clipboard.writeText(senhasGeradas.join("\n"))
                }
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-4"
              >
                Copiar para clipboard
              </button>
            </div>
          )}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Dicas para Usar Senhas Seguras</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2">
                <li>Use uma senha única para cada conta online.</li>
                <li>
                  Evite usar informações pessoais como datas de nascimento ou
                  nomes de familiares.
                </li>
                <li>
                  Quanto maior a senha, mais segura ela será. Tente usar senhas
                  com pelo menos 12 caracteres.
                </li>
                <li>
                  Use um gerenciador de senhas para armazenar suas senhas de
                  forma segura.
                </li>
                <li>
                  Ative a autenticação de dois fatores sempre que possível para
                  uma camada extra de segurança.
                </li>
                <li>
                  Mude suas senhas regularmente, especialmente se houver
                  suspeita de violação de dados.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>A Importância de Senhas Fortes</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Senhas fortes são a primeira linha de defesa contra acesso não
              autorizado às suas contas online. Um bom gerador de senhas ajuda
              a:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>
                Criar senhas únicas para cada conta, reduzindo o risco de
                comprometimento múltiplo.
              </li>
              <li>
                Gerar combinações complexas que são difíceis de adivinhar ou
                quebrar por força bruta.
              </li>
              <li>
                Incluir uma mistura de caracteres que aumenta significativamente
                a segurança.
              </li>
              <li>
                Evitar o uso de informações pessoais previsíveis em suas senhas.
              </li>
              <li>
                Cumprir requisitos de segurança rigorosos de várias plataformas
                e serviços.
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para Usar Senhas Seguras</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>Use uma senha única para cada conta online.</li>
              <li>
                Evite usar informações pessoais como datas de nascimento ou
                nomes de familiares.
              </li>
              <li>
                Quanto maior a senha, mais segura ela será. Tente usar senhas
                com pelo menos 12 caracteres.
              </li>
              <li>
                Use um gerenciador de senhas para armazenar suas senhas de forma
                segura.
              </li>
              <li>
                Ative a autenticação de dois fatores sempre que possível para
                uma camada extra de segurança.
              </li>
              <li>
                Mude suas senhas regularmente, especialmente se houver suspeita
                de violação de dados.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
