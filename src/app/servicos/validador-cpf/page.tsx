"use client";

import type React from "react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, X, Copy, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/header/page-header";

export default function ValidadorCPF() {
  const [cpf, setCPF] = useState("");
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(
    null
  );
  const [copiado, setCopiado] = useState(false);

  const formatarCPF = (valor: string) => {
    // Remove tudo que não é número
    const apenasNumeros = valor.replace(/\D/g, "");

    // Aplica a máscara
    return apenasNumeros
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
      .substring(0, 14);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarCPF(e.target.value);
    setCPF(valorFormatado);
  };

  const validarCPF = () => {
    const cpfLimpo = cpf.replace(/[^\d]/g, "");

    if (cpfLimpo.length !== 11 || /^(\d)\1{10}$/.test(cpfLimpo)) {
      setResultado("inválido");
      return;
    }

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) {
      soma = soma + Number.parseInt(cpfLimpo.substring(i - 1, i)) * (11 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== Number.parseInt(cpfLimpo.substring(9, 10))) {
      setResultado("inválido");
      return;
    }

    soma = 0;
    for (let i = 1; i <= 10; i++) {
      soma = soma + Number.parseInt(cpfLimpo.substring(i - 1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== Number.parseInt(cpfLimpo.substring(10, 11))) {
      setResultado("inválido");
    } else {
      setResultado("válido");
    }
  };

  const copiarCPF = () => {
    navigator.clipboard.writeText(cpf);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const limparCampo = () => {
    setCPF("");
    setResultado(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Validador de CPF"
        description="Verifica formato e dígitos verificadores de um CPF para QA e testes de formulários. Digite o número e clique em Validar CPF para ver o resultado."
        showBackButton={true}
      />
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto mb-5">
          <CardHeader>
            <CardTitle>Validar CPF</CardTitle>
            <CardDescription>
              Digite o CPF para verificar se é válido. A formatação será
              aplicada automaticamente.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={cpf}
                onChange={handleChange}
                placeholder="000.000.000-00"
                className="text-lg py-6"
                maxLength={14}
              />
              {cpf && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                onClick={validarCPF}
                className="flex-1"
                disabled={cpf.length !== 14}
              >
                Validar CPF
              </Button>
              <Button
                variant="outline"
                onClick={copiarCPF}
                disabled={!cpf}
                className={copiado ? "bg-green-50" : ""}
              >
                {copiado ? <Check size={20} /> : <Copy size={20} />}
              </Button>
            </div>

            {resultado && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-lg flex items-center gap-2 ${
                  resultado === "válido"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {resultado === "válido" ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="font-medium">
                  CPF {resultado === "válido" ? "válido" : "inválido"}
                </span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se o CPF
                segue as regras da Receita Federal, incluindo o cálculo dos
                dígitos verificadores.
              </p>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o
                número segue as regras matemáticas do CPF. Não consulta bases de
                dados oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>A Importância da Validação de CPF</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              A validação de CPF é crucial em diversas situações do cotidiano:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Previne fraudes em cadastros e transações financeiras</li>
              <li>Garante a precisão em processos de identificação pessoal</li>
              <li>
                Auxilia na conformidade com regulamentações de proteção de dados
              </li>
              <li>Melhora a qualidade de bases de dados de clientes</li>
              <li>Facilita a detecção de erros de digitação em formulários</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como Funciona o CPF</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              O CPF (Cadastro de Pessoas Físicas) é composto por 11 dígitos,
              estruturados da seguinte forma:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Os 9 primeiros dígitos são números base</li>
              <li>
                Os 2 últimos dígitos são verificadores, calculados a partir dos
                9 primeiros
              </li>
            </ul>
            <p className="mt-4">
              O algoritmo de validação verifica se os dígitos verificadores
              correspondem aos cálculos baseados nos números base, garantindo a
              integridade matemática do CPF.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
