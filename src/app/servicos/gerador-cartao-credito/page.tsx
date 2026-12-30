"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy } from "lucide-react";
import { PageHeader } from "@/components/header/page-header";

const bandeiras = [
  { nome: "MasterCard", prefixo: "5", comprimento: 16 },
  { nome: "Visa", prefixo: "4", comprimento: 16 },
  { nome: "American Express", prefixo: "37", comprimento: 15 },
  { nome: "Diners Club", prefixo: "36", comprimento: 14 },
  { nome: "Discover", prefixo: "6011", comprimento: 16 },
  { nome: "enRoute", prefixo: "2014", comprimento: 15 },
  { nome: "JCB", prefixo: "35", comprimento: 16 },
  { nome: "Voyager", prefixo: "8699", comprimento: 15 },
  { nome: "HiperCard", prefixo: "606282", comprimento: 16 },
  { nome: "Aura", prefixo: "50", comprimento: 16 },
];

function gerarNumeroCartao(prefixo: string, comprimento: number) {
  let numero = prefixo;
  while (numero.length < comprimento - 1) {
    numero += Math.floor(Math.random() * 10).toString();
  }
  let soma = 0;
  let par = false;
  for (let i = numero.length - 1; i >= 0; i--) {
    let d = Number.parseInt(numero.charAt(i));
    if (par) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    soma += d;
    par = !par;
  }
  const digito = (10 - (soma % 10)) % 10;
  return numero + digito.toString();
}

function gerarDataValidade() {
  const mes = Math.floor(Math.random() * 12) + 1;
  const ano = new Date().getFullYear() + Math.floor(Math.random() * 5) + 1;
  return `${mes.toString().padStart(2, "0")}/${ano.toString().slice(-2)}`;
}

function gerarCVV() {
  return Math.floor(Math.random() * 900 + 100).toString();
}

export default function GeradorCartaoCredito() {
  const [bandeiraEscolhida, setBandeiraEscolhida] = useState("");
  const [numeroCartao, setNumeroCartao] = useState("");
  const [dataValidade, setDataValidade] = useState("");
  const [cvv, setCvv] = useState("");

  const gerarCartao = () => {
    const bandeira = bandeiras.find((b) => b.nome === bandeiraEscolhida);
    if (bandeira) {
      setNumeroCartao(
        gerarNumeroCartao(bandeira.prefixo, bandeira.comprimento)
      );
      setDataValidade(gerarDataValidade());
      setCvv(gerarCVV());
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <PageHeader
        title="Gerador de Número de Cartão de Crédito"
        description="Monta dados fictícios de cartão para desenvolvedores testarem formulários de pagamento. Selecione a bandeira e clique em Gerar Cartão; não use em compras."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bandeira">Bandeira do Cartão de Crédito</Label>
              <Select
                value={bandeiraEscolhida}
                onValueChange={setBandeiraEscolhida}
              >
                <SelectTrigger id="bandeira">
                  <SelectValue placeholder="Selecione uma bandeira" />
                </SelectTrigger>
                <SelectContent>
                  {bandeiras.map((bandeira) => (
                    <SelectItem key={bandeira.nome} value={bandeira.nome}>
                      {bandeira.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={gerarCartao} disabled={!bandeiraEscolhida}>
              Gerar Cartão
            </Button>
            {numeroCartao && (
              <div className="space-y-2">
                <div>
                  <Label>Número do Cartão</Label>
                  <div className="flex items-center gap-4">
                    <Input value={numeroCartao} readOnly />
                    <Button
                      onClick={() =>
                        navigator.clipboard.writeText(numeroCartao)
                      }
                      className="bg-green-600 hover:bg-green-800 flex items-center"
                    >
                      Copiar <Copy size={16} />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>Data de Validade</Label>
                  <div className="flex items-center gap-4">
                    <Input value={dataValidade} readOnly />
                    <Button
                      onClick={() =>
                        navigator.clipboard.writeText(numeroCartao)
                      }
                      className="bg-green-600 hover:bg-green-800 flex items-center"
                    >
                      Copiar <Copy size={16} />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>CVV</Label>
                  <div className="flex items-center gap-4">
                    <Input value={cvv} readOnly />
                    <Button
                      onClick={() =>
                        navigator.clipboard.writeText(numeroCartao)
                      }
                      className="bg-green-600 hover:bg-green-800 flex items-center"
                    >
                      Copiar <Copy size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Sobre o Gerador de Cartão de Crédito</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Este gerador cria números de cartão de crédito válidos para fins
              de teste. Estes números:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Seguem o algoritmo de Luhn para validação de números de cartão
              </li>
              <li>Usam prefixos reais de diferentes bandeiras de cartão</li>
              <li>Geram datas de validade e códigos CVV realistas</li>
              <li>
                São úteis para testar sistemas de pagamento e formulários de
                checkout
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Usos Apropriados</CardTitle>
          </CardHeader>
          <CardContent>
            <p>O gerador de cartão de crédito é uma ferramenta valiosa para:</p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Desenvolvedores testando sistemas de pagamento online</li>
              <li>Designers criando mockups de interfaces de pagamento</li>
              <li>
                QA testers verificando a validação de formulários de cartão de
                crédito
              </li>
              <li>
                Educadores demonstrando o funcionamento de sistemas de pagamento
              </li>
            </ul>
            <p className="mt-4">
              Lembre-se: estes números são apenas para teste e não podem ser
              usados para transações reais.
            </p>
          </CardContent>
        </Card>
        <div className="mt-8 p-4 bg-yellow-100 rounded-lg">
          <h2 className="text-lg font-bold mb-2">IMPORTANTE</h2>
          <p>
            Nosso gerador online de Cartão de Crédito tem como intenção ajudar
            estudantes, programadores, analistas e testadores a gerar Cartões
            válidos. Normalmente necessários para testar seus softwares em
            desenvolvimento.
          </p>
          <p className="mt-2">
            Esses dados não servem para fazer compras na internet. A má
            utilização dos dados aqui gerados é de total responsabilidade do
            usuário.
          </p>
          <p className="mt-2">
            Os números são gerados de forma aleatória, respeitando as regras de
            criação de cada documento.
          </p>
        </div>
      </div>
    </div>
  );
}
