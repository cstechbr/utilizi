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
import { Check, X, Copy, AlertCircle, Car } from "lucide-react";
import { PageHeader } from "@/components/header/page-header";

type PlacaFormato = "mercosul" | "antiga" | null;

export default function ValidadorPlaca() {
  const [placa, setPlaca] = useState("");
  const [resultado, setResultado] = useState<"válido" | "inválido" | null>(
    null
  );
  const [formato, setFormato] = useState<PlacaFormato>(null);
  const [copiado, setCopiado] = useState(false);

  const formatarPlaca = (valor: string) => {
    // Remove caracteres especiais
    const placaLimpa = valor.replace(/[^A-Za-z0-9]/g, "").toUpperCase();

    if (placaLimpa.length <= 7) {
      // Detecta o formato
      const isMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/.test(placaLimpa);
      const isAntiga = /^[A-Z]{3}[0-9]{4}$/.test(placaLimpa);

      if (isMercosul) setFormato("mercosul");
      else if (isAntiga) setFormato("antiga");
      else setFormato(null);

      // Aplica a máscara
      return placaLimpa.replace(/^(.{3})(.{4})$/, "$1-$2");
    }
    return placaLimpa.substring(0, 8);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valorFormatado = formatarPlaca(e.target.value);
    setPlaca(valorFormatado);
  };

  const validarPlaca = () => {
    const placaLimpa = placa.replace(/[^A-Z0-9]/g, "");

    // Validação placa Mercosul
    const validaMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/.test(placaLimpa);

    // Validação placa antiga
    const validaAntiga = /^[A-Z]{3}[0-9]{4}$/.test(placaLimpa);

    setResultado(validaMercosul || validaAntiga ? "válido" : "inválido");
  };

  const copiarPlaca = () => {
    navigator.clipboard.writeText(placa);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const limparCampo = () => {
    setPlaca("");
    setResultado(null);
    setFormato(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Validador de Placa de Veículo"
        description="Confere se uma placa segue o padrão antigo ou Mercosul, útil para formulários e sistemas de frota. Digite a placa e clique em Validar Placa."
        showBackButton={true}
      />
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-lg mx-auto mb-5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Car className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle>Validar Placa</CardTitle>
                <CardDescription>
                  Digite a placa para verificar se é válida. Suporta formato
                  Mercosul e antigo.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                value={placa}
                onChange={handleChange}
                placeholder="ABC-1234 ou ABC1D23"
                className="text-lg py-6"
                maxLength={8}
              />
              {placa && (
                <button
                  onClick={limparCampo}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {formato && (
              <div className="text-sm text-green-600">
                Formato detectado:{" "}
                {formato === "mercosul" ? "Mercosul" : "Antigo"}
              </div>
            )}

            <div className="flex gap-2">
              <Button
                onClick={validarPlaca}
                className="flex-1"
                disabled={placa.length < 7}
              >
                Validar Placa
              </Button>
              <Button
                variant="outline"
                onClick={copiarPlaca}
                disabled={!placa}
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
                  Placa {resultado === "válido" ? "válida" : "inválida"}
                </span>
              </motion.div>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>
                <strong>Como funciona:</strong> O validador verifica se a placa
                segue os padrões:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Formato antigo: ABC-1234</li>
                <li>Formato Mercosul: ABC1D23</li>
              </ul>
              <p>
                <strong>Importante:</strong> Este validador apenas verifica se o
                formato da placa está correto. Não consulta bases de dados
                oficiais.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>
              A Importância da Validação de Placas de Veículos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Validar placas de veículos é fundamental em várias situações:</p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Auxilia na identificação de veículos roubados ou clonados</li>
              <li>
                Facilita o controle de acesso em estacionamentos e pedágios
              </li>
              <li>
                Melhora a precisão em sistemas de multas e fiscalização de
                trânsito
              </li>
              <li>
                Ajuda na verificação de informações em compra e venda de
                veículos usados
              </li>
              <li>
                Contribui para a segurança em locadoras de veículos e empresas
                de transporte
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Entendendo os Formatos de Placas</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              No Brasil, existem dois formatos principais de placas de veículos:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Formato Antigo: ABC-1234 (três letras seguidas de quatro
                números)
              </li>
              <li>
                Formato Mercosul: ABC1D23 (três letras, um número, uma letra e
                dois números)
              </li>
            </ul>
            <p className="mt-4">
              O formato Mercosul foi adotado para padronizar as placas entre os
              países do Mercosul e dificultar falsificações. Este validador
              verifica a conformidade com ambos os formatos, garantindo a
              validade estrutural da placa.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
