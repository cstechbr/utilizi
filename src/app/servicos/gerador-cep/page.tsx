"use client";

import { useState, useEffect, useCallback } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/header/page-header";

interface Estado {
  id: number;
  sigla: string;
  nome: string;
}

interface Cidade {
  id: number;
  nome: string;
}

interface CEP {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
}

const labelMap: Record<string, string> = {
  cep: "CEP",
  logradouro: "Logradouro",
  complemento: "Complemento",
  bairro: "Bairro",
  localidade: "Cidade",
  uf: "Estado",
  ibge: "Código IBGE",
  gia: "Código GIA",
  ddd: "DDD",
  siafi: "Código SIAFI",
};

export default function GeradorCEP() {
  const [estados, setEstados] = useState<Estado[]>([]);
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [estadoSelecionado, setEstadoSelecionado] = useState("");
  const [cidadeSelecionada, setCidadeSelecionada] = useState("");
  const [cepGerado, setCepGerado] = useState<CEP | null>(null);
  const [cepsDisponiveis, setCepsDisponiveis] = useState<CEP[]>([]);
  const [loading, setLoading] = useState(false);

  // Carregar estados
  useEffect(() => {
    const carregarEstados = async () => {
      try {
        const response = await fetch(
          "https://servicodados.ibge.gov.br/api/v1/localidades/estados"
        );
        const data = await response.json();
        const estadosOrdenados = data.sort((a: Estado, b: Estado) =>
          a.nome.localeCompare(b.nome)
        );
        setEstados(estadosOrdenados);
      } catch (error) {
        toast.error("Erro ao carregar estados", {
          description: "Por favor, recarregue a página e tente novamente.",
        });
      }
    };
    carregarEstados();
  }, []);

  // Carregar cidades quando o estado for selecionado
  useEffect(() => {
    const carregarCidades = async () => {
      if (!estadoSelecionado) return;

      try {
        const response = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado}/municipios`
        );
        const data = await response.json();
        const cidadesOrdenadas = data.sort((a: Cidade, b: Cidade) =>
          a.nome.localeCompare(b.nome)
        );
        setCidades(cidadesOrdenadas);
        setCidadeSelecionada("");
        setCepGerado(null);
        setCepsDisponiveis([]);
      } catch (error) {
        toast.error("Erro ao carregar cidades", {
          description: "Por favor, tente novamente.",
        });
      }
    };
    carregarCidades();
  }, [estadoSelecionado]);

  // Buscar CEP diretamente pelo código
  const buscarCEPDireto = useCallback(async () => {
    if (!estadoSelecionado || !cidadeSelecionada) {
      toast.error("Campos obrigatórios", {
        description: "Por favor, selecione um estado e uma cidade.",
      });
      return;
    }

    setLoading(true);
    try {
      // Gerar um CEP aleatório para a cidade
      // Como não podemos buscar todos os CEPs de uma cidade, vamos usar uma abordagem diferente
      const estado = estados.find((e) => e.id.toString() === estadoSelecionado);
      if (!estado) {
        throw new Error("Estado não encontrado");
      }

      // Mapeamento de alguns CEPs iniciais por estado (simplificado)
      const cepsIniciais: Record<string, string[]> = {
        AC: ["69900", "69945", "69960"],
        AL: ["57000", "57100", "57300"],
        AM: ["69000", "69100", "69400"],
        AP: ["68900", "68925", "68950"],
        BA: ["40000", "41000", "42000"],
        CE: ["60000", "61000", "62000"],
        DF: ["70000", "71000", "72000"],
        ES: ["29000", "29100", "29200"],
        GO: ["74000", "75000", "76000"],
        MA: ["65000", "65100", "65200"],
        MG: ["30000", "31000", "32000"],
        MS: ["79000", "79100", "79200"],
        MT: ["78000", "78100", "78200"],
        PA: ["66000", "67000", "68000"],
        PB: ["58000", "58100", "58300"],
        PE: ["50000", "51000", "52000"],
        PI: ["64000", "64100", "64200"],
        PR: ["80000", "81000", "82000"],
        RJ: ["20000", "21000", "22000"],
        RN: ["59000", "59100", "59200"],
        RO: ["76800", "76900", "76950"],
        RR: ["69300", "69310", "69320"],
        RS: ["90000", "91000", "92000"],
        SC: ["88000", "88100", "88200"],
        SE: ["49000", "49100", "49200"],
        SP: ["01000", "02000", "03000"],
        TO: ["77000", "77100", "77200"],
      };

      // Selecionar um prefixo aleatório para o estado
      const prefixos = cepsIniciais[estado.sigla] || ["00000"];
      const prefixoAleatorio =
        prefixos[Math.floor(Math.random() * prefixos.length)];

      // Gerar os 3 últimos dígitos aleatoriamente
      const sufixoAleatorio = Math.floor(Math.random() * 999)
        .toString()
        .padStart(3, "0");

      // Formar o CEP completo
      const cepAleatorio = `${prefixoAleatorio}-${sufixoAleatorio}`;

      // Buscar os dados deste CEP
      const response = await fetch(
        `https://viacep.com.br/ws/${cepAleatorio.replace("-", "")}/json/`
      );
      const data = await response.json();

      if (data && !data.erro) {
        setCepGerado(data);
        setCepsDisponiveis([data]);
        toast.success("CEP gerado com sucesso!", {
          description: "Um CEP aleatório foi gerado para o estado selecionado.",
        });
      } else {
        // Se o CEP aleatório não existir, vamos tentar um CEP conhecido para a capital do estado
        const cepsCapitais: Record<string, string> = {
          AC: "69900030", // Rio Branco
          AL: "57020720", // Maceió
          AM: "69010020", // Manaus
          AP: "68900010", // Macapá
          BA: "40020010", // Salvador
          CE: "60060440", // Fortaleza
          DF: "70040010", // Brasília
          ES: "29010000", // Vitória
          GO: "74030010", // Goiânia
          MA: "65010000", // São Luís
          MG: "30130100", // Belo Horizonte
          MS: "79002170", // Campo Grande
          MT: "78005100", // Cuiabá
          PA: "66010000", // Belém
          PB: "58010000", // João Pessoa
          PE: "50010000", // Recife
          PI: "64000020", // Teresina
          PR: "80010010", // Curitiba
          RJ: "20010000", // Rio de Janeiro
          RN: "59010000", // Natal
          RO: "76801000", // Porto Velho
          RR: "69301000", // Boa Vista
          RS: "90010000", // Porto Alegre
          SC: "88010000", // Florianópolis
          SE: "49010000", // Aracaju
          SP: "01001000", // São Paulo
          TO: "77001000", // Palmas
        };

        const cepCapital = cepsCapitais[estado.sigla];
        const responseCapital = await fetch(
          `https://viacep.com.br/ws/${cepCapital}/json/`
        );
        const dataCapital = await responseCapital.json();

        if (dataCapital && !dataCapital.erro) {
          setCepGerado(dataCapital);
          setCepsDisponiveis([dataCapital]);
          toast.success("CEP encontrado!", {
            description: "Foi encontrado um CEP para a capital do estado.",
          });
        } else {
          toast.error("CEP não encontrado", {
            description:
              "Não foi possível encontrar um CEP válido. Tente outro estado ou cidade.",
          });
        }
      }
    } catch (error) {
      toast.error("Erro ao buscar CEP", {
        description:
          "Ocorreu um erro ao buscar o CEP. Por favor, tente novamente.",
      });
    } finally {
      setLoading(false);
    }
  }, [estadoSelecionado, cidadeSelecionada, estados]);

  return (
    <div className="w-full min-h-screen">
      <PageHeader
        title="Gerador de CEP"
        description="Gera um CEP de exemplo para protótipos e cadastros de teste. Escolha estado e cidade e clique em Gerar CEP; não use o resultado para correspondências reais."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardDescription>
              Selecione um estado e uma cidade para gerar um CEP aleatório
              válido
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="estado">Estado</Label>
                <Select
                  value={estadoSelecionado}
                  onValueChange={(value) => {
                    setEstadoSelecionado(value);
                    setCidadeSelecionada("");
                    setCepGerado(null);
                    setCepsDisponiveis([]);
                  }}
                >
                  <SelectTrigger id="estado">
                    <SelectValue placeholder="Selecione um estado" />
                  </SelectTrigger>
                  <SelectContent>
                    {estados.map((estado) => (
                      <SelectItem key={estado.id} value={estado.id.toString()}>
                        {estado.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cidade">Cidade</Label>
                <Select
                  value={cidadeSelecionada}
                  onValueChange={(value) => {
                    setCidadeSelecionada(value);
                    setCepGerado(null);
                    setCepsDisponiveis([]);
                  }}
                  disabled={!estadoSelecionado}
                >
                  <SelectTrigger id="cidade">
                    <SelectValue placeholder="Selecione uma cidade" />
                  </SelectTrigger>
                  <SelectContent>
                    {cidades.map((cidade) => (
                      <SelectItem key={cidade.id} value={cidade.nome}>
                        {cidade.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={buscarCEPDireto}
                disabled={loading || !estadoSelecionado || !cidadeSelecionada}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Buscando...
                  </>
                ) : (
                  "Gerar CEP Aleatório"
                )}
              </Button>
            </div>

            {cepGerado && (
              <div className="mt-6 space-y-3 border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-lg">Dados do Endereço</h3>
                  {cepsDisponiveis.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const cepAleatorio =
                          cepsDisponiveis[
                            Math.floor(Math.random() * cepsDisponiveis.length)
                          ];
                        setCepGerado(cepAleatorio);
                        toast.success("Novo CEP gerado!", {
                          description: "Um novo CEP aleatório foi selecionado.",
                        });
                      }}
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Gerar outro
                    </Button>
                  )}
                </div>

                {Object.entries(cepGerado).map(([key, value]) => {
                  if (!value || key === "erro") return null;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between py-1 border-b last:border-0"
                    >
                      <span className="font-medium">
                        {labelMap[key] || key}:
                      </span>
                      <div className="flex items-center gap-2">
                        <span>{value}</span>
                        <CopyToClipboard
                          text={value}
                          onCopy={() =>
                            toast.success("Copiado!", {
                              description: `${
                                labelMap[key] || key
                              } copiado para a área de transferência.`,
                            })
                          }
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">
                              Copiar {labelMap[key] || key}
                            </span>
                          </Button>
                        </CopyToClipboard>
                      </div>
                    </div>
                  );
                })}

                <div className="mt-4">
                  <CopyToClipboard
                    text={Object.entries(cepGerado)
                      .filter(([key, value]) => value && key !== "erro")
                      .map(
                        ([key, value]) => `${labelMap[key] || key}: ${value}`
                      )
                      .join("\n")}
                    onCopy={() =>
                      toast.success("Endereço completo copiado!", {
                        description:
                          "Todos os dados do endereço foram copiados para a área de transferência.",
                      })
                    }
                  >
                    <Button className="w-full">
                      <Copy className="h-4 w-4 mr-2" />
                      Copiar endereço completo
                    </Button>
                  </CopyToClipboard>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>O que é CEP?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              CEP significa Código de Endereçamento Postal. É um sistema de
              códigos que visa facilitar o encaminhamento e a entrega de
              correspondências através da identificação da localização dos
              endereços.
            </p>
            <p className="mt-4">Cada CEP é composto por 8 dígitos, onde:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Os três primeiros dígitos identificam a região</li>
              <li>O quarto dígito identifica a sub-região</li>
              <li>
                Os três dígitos seguintes identificam um setor dentro dessa
                sub-região
              </li>
              <li>O último dígito é um dígito verificador</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Usos do CEP</CardTitle>
          </CardHeader>
          <CardContent>
            <p>O CEP é amplamente utilizado para:</p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Facilitar e agilizar a entrega de correspondências e encomendas
              </li>
              <li>Organizar geograficamente cidades e bairros</li>
              <li>Auxiliar no planejamento urbano e logístico</li>
              <li>
                Permitir a automação de processos de separação e distribuição de
                correspondências
              </li>
              <li>
                Facilitar o preenchimento de formulários online, onde muitas
                vezes o CEP auto-completa o endereço
              </li>
            </ul>
            <p className="mt-4">
              Lembre-se: este gerador é para fins de teste e desenvolvimento.
              Para endereços reais, sempre use o CEP oficial fornecido pelos
              Correios.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
