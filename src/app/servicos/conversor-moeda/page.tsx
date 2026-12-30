"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { RefreshCw, ArrowRightLeft, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/header/page-header";

// Definição das moedas por região
const moedasPorRegiao = {
  americas: [
    { id: "BRL", nome: "Real Brasileiro" },
    { id: "USD", nome: "Dólar Americano" },
    { id: "CAD", nome: "Dólar Canadense" },
    { id: "ARS", nome: "Peso Argentino" },
    { id: "CLP", nome: "Peso Chileno" },
    { id: "MXN", nome: "Peso Mexicano" },
    { id: "PEN", nome: "Sol Peruano" },
    { id: "UYU", nome: "Peso Uruguaio" },
  ],
  europa: [
    { id: "EUR", nome: "Euro" },
    { id: "GBP", nome: "Libra Esterlina" },
    { id: "CHF", nome: "Franco Suíço" },
    { id: "SEK", nome: "Coroa Sueca" },
    { id: "NOK", nome: "Coroa Norueguesa" },
    { id: "DKK", nome: "Coroa Dinamarquesa" },
    { id: "PLN", nome: "Złoty Polonês" },
    { id: "CZK", nome: "Coroa Tcheca" },
  ],
  asia: [
    { id: "JPY", nome: "Iene Japonês" },
    { id: "CNY", nome: "Yuan Chinês" },
    { id: "HKD", nome: "Dólar de Hong Kong" },
    { id: "KRW", nome: "Won Sul-Coreano" },
    { id: "INR", nome: "Rupia Indiana" },
    { id: "SGD", nome: "Dólar de Singapura" },
    { id: "THB", nome: "Baht Tailandês" },
    { id: "MYR", nome: "Ringgit Malaio" },
  ],
  oceania: [
    { id: "AUD", nome: "Dólar Australiano" },
    { id: "NZD", nome: "Dólar Neozelandês" },
  ],
  africa: [
    { id: "ZAR", nome: "Rand Sul-Africano" },
    { id: "EGP", nome: "Libra Egípcia" },
    { id: "MAD", nome: "Dirham Marroquino" },
    { id: "NGN", nome: "Naira Nigeriana" },
  ],
  oriente_medio: [
    { id: "AED", nome: "Dirham dos Emirados" },
    { id: "SAR", nome: "Riyal Saudita" },
    { id: "ILS", nome: "Novo Shekel Israelense" },
    { id: "TRY", nome: "Lira Turca" },
  ],
};

export default function ConversorMoeda() {
  const [valor, setValor] = useState<string>("1");
  const [moedaDe, setMoedaDe] = useState<string>("BRL");
  const [moedaPara, setMoedaPara] = useState<string>("USD");
  const [resultado, setResultado] = useState<number | null>(null);
  const [categoriaAtiva, setCategoriaAtiva] = useState("americas");
  const [taxas, setTaxas] = useState<Record<string, number>>({});
  const [carregando, setCarregando] = useState(true);
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const buscarTaxas = async () => {
      let cachedRates: Record<string, number> = {};
      let cachedDate = "";
      setCarregando(true);
      setErro(null);

      try {
        const cached = localStorage.getItem("taxas_cache");
        if (cached) {
          const parsed = JSON.parse(cached) as {
            taxas?: Record<string, unknown>;
            timestamp?: number;
            date?: string;
          };
          const isFresh =
            typeof parsed.timestamp === "number" &&
            Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000;

          if (isFresh && parsed.taxas) {
            cachedRates = Object.fromEntries(
              Object.entries(parsed.taxas).filter(
                ([, rate]) => typeof rate === "number" && Number.isFinite(rate)
              )
            ) as Record<string, number>;
            cachedRates.USD = 1;
            cachedDate = parsed.date ?? new Date(parsed.timestamp!).toLocaleDateString("pt-BR");
            if (!cancelled) {
              setTaxas(cachedRates);
              setUltimaAtualizacao(cachedDate);
            }
          }
        }
      } catch {
        cachedRates = {};
      }

      try {
        const response = await fetch("https://api.frankfurter.dev/v2/rates?base=USD");
        if (!response.ok) throw new Error("Falha ao consultar taxas de referência.");

        const data = (await response.json()) as {
          date?: string;
          quote?: string;
          rate?: number;
        }[];
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("A API não retornou taxas de referência.");
        }

        const latestRates = data.reduce<Record<string, number>>(
          (result, item) => {
            if (item.quote && typeof item.rate === "number" && Number.isFinite(item.rate)) {
              result[item.quote] = item.rate;
            }
            return result;
          },
          { USD: 1 }
        );
        const latestDate = data.find((item) => item.date)?.date ?? "";
        if (Object.keys(latestRates).length < 2) {
          throw new Error("A API não retornou taxas utilizáveis.");
        }

        if (!cancelled) {
          setTaxas(latestRates);
          setUltimaAtualizacao(
            latestDate
              ? new Date(`${latestDate}T00:00:00`).toLocaleDateString("pt-BR")
              : ""
          );
          try {
            localStorage.setItem(
              "taxas_cache",
              JSON.stringify({ taxas: latestRates, timestamp: Date.now(), date: latestDate })
            );
          } catch {
            // A conversão continua disponível se o navegador bloquear o cache.
          }
        }
      } catch {
        if (cancelled) return;
        if (Object.keys(cachedRates).length > 1) {
          setTaxas(cachedRates);
          setUltimaAtualizacao(cachedDate);
          setErro("Não foi possível atualizar as taxas. Usando o cache recente do navegador.");
        } else {
          setTaxas({ USD: 1 });
          setErro("Não foi possível carregar as taxas de referência. Tente novamente mais tarde.");
        }
      } finally {
        if (!cancelled) setCarregando(false);
      }
    };

    void buscarTaxas();
    const intervalo = setInterval(() => void buscarTaxas(), 3600000);
    return () => {
      cancelled = true;
      clearInterval(intervalo);
    };
  }, [refreshCount]);

  // Converter valores
  const converter = () => {
    if (
      !valor ||
      !moedaDe ||
      !moedaPara ||
      !taxas[moedaDe] ||
      !taxas[moedaPara]
    ) {
      toast.error("Dados insuficientes para conversão");
      return;
    }

    try {
      const valorNumerico = Number(valor.replace(",", "."));
      if (isNaN(valorNumerico)) {
        toast.error("Valor inválido");
        return;
      }

      // Converter primeiro para USD (moeda base da API) e depois para a moeda desejada
      const valorEmUSD = valorNumerico / taxas[moedaDe];
      const valorConvertido = valorEmUSD * taxas[moedaPara];

      setResultado(valorConvertido);
    } catch {
      toast.error("Erro ao realizar conversão");
    }
  };

  // Formatar valor monetário
  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(valor);
  };

  // Trocar moedas de posição
  const trocarMoedas = () => {
    setMoedaDe(moedaPara);
    setMoedaPara(moedaDe);
  };

  // Atualizar taxas manualmente
  const atualizarTaxas = () => {
    setTaxas({});
    setCarregando(true);
    setRefreshCount((count) => count + 1);
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <PageHeader
        title="Conversor de Moedas"
        description="Converte um valor entre moedas para viajantes, estudantes e quem acompanha preços internacionais. Escolha as moedas de origem e destino, informe o valor e clique em Converter."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Conversor de Moedas</CardTitle>
                <CardDescription>
                  Taxas de referência da Frankfurter, não cotações em tempo real.
                </CardDescription>
              </div>
              <div className="text-sm text-muted-foreground">
                Última atualização: {ultimaAtualizacao}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={atualizarTaxas}
                  className="ml-2"
                  disabled={carregando}
                >
                  <RefreshCw
                    className={`h-4 w-4 ${carregando ? "animate-spin" : ""}`}
                  />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {erro && (
              <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2 text-yellow-700">
                <AlertCircle className="h-5 w-5" />
                <p>{erro}</p>
              </div>
            )}

            <Tabs
              defaultValue="americas"
              value={categoriaAtiva}
              onValueChange={setCategoriaAtiva}
            >
              <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-6">
                <TabsTrigger value="americas">
                  Américas ({moedasPorRegiao.americas.length})
                </TabsTrigger>
                <TabsTrigger value="europa">
                  Europa ({moedasPorRegiao.europa.length})
                </TabsTrigger>
                <TabsTrigger value="asia">
                  Ásia ({moedasPorRegiao.asia.length})
                </TabsTrigger>
                <TabsTrigger value="oceania">
                  Oceania ({moedasPorRegiao.oceania.length})
                </TabsTrigger>
                <TabsTrigger value="africa">
                  África ({moedasPorRegiao.africa.length})
                </TabsTrigger>
                <TabsTrigger value="oriente_medio">
                  Oriente Médio ({moedasPorRegiao.oriente_medio.length})
                </TabsTrigger>
              </TabsList>

              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">De:</label>
                    <select
                      value={moedaDe}
                      onChange={(e) => setMoedaDe(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      {Object.entries(moedasPorRegiao).map(
                        ([regiao, moedas]) => (
                          <optgroup
                            key={regiao}
                            label={
                              regiao.charAt(0).toUpperCase() + regiao.slice(1)
                            }
                          >
                            {moedas.filter((moeda) => taxas[moeda.id] !== undefined).map((moeda) => (
                              <option key={moeda.id} value={moeda.id}>
                                {moeda.nome} ({moeda.id})
                              </option>
                            ))}
                          </optgroup>
                        )
                      )}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Para:</label>
                    <select
                      value={moedaPara}
                      onChange={(e) => setMoedaPara(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      {Object.entries(moedasPorRegiao).map(
                        ([regiao, moedas]) => (
                          <optgroup
                            key={regiao}
                            label={
                              regiao.charAt(0).toUpperCase() + regiao.slice(1)
                            }
                          >
                            {moedas.filter((moeda) => taxas[moeda.id] !== undefined).map((moeda) => (
                              <option key={moeda.id} value={moeda.id}>
                                {moeda.nome} ({moeda.id})
                              </option>
                            ))}
                          </optgroup>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={trocarMoedas}
                    className="rounded-full"
                  >
                    <ArrowRightLeft className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Valor:</label>
                    <Input
                      type="text"
                      value={valor}
                      onChange={(e) => setValor(e.target.value)}
                      placeholder="Digite o valor a ser convertido"
                    />
                  </div>
                  <Button
                    onClick={converter}
                    className="bg-green-600 hover:bg-green-700"
                    disabled={carregando}
                  >
                    {carregando ? "Carregando..." : "Converter"}
                  </Button>
                </div>

                {resultado !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-6 bg-green-50 rounded-lg border border-green-100"
                  >
                    <div className="text-lg font-medium">Resultado:</div>
                    <div className="text-2xl font-bold text-green-700">
                      {formatarMoeda(resultado)} {moedaPara}
                    </div>
                    <div className="text-sm text-gray-600 mt-2">
                      <span className="font-medium">Taxa:</span> 1 {moedaDe} ={" "}
                      {formatarMoeda(taxas[moedaPara] / taxas[moedaDe])}{" "}
                      {moedaPara}
                    </div>
                  </motion.div>
                )}
              </div>
            </Tabs>
          </CardContent>
        </Card>
        <Card className="max-w-4xl mx-auto mb-8">
          <CardHeader>
            <CardTitle>Por que usar um conversor de moedas?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Um conversor de moedas é uma ferramenta essencial para diversas
              situações:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Planejamento de viagens internacionais</li>
              <li>Comércio internacional e importações</li>
              <li>Investimentos em moedas estrangeiras</li>
              <li>Análise de custos em diferentes mercados</li>
              <li>Comparação de preços de produtos internacionais</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="max-w-4xl mx-auto mt-8">
          <CardHeader>
            <CardTitle>Dicas para Uso Eficiente</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Verifique as taxas de câmbio regularmente, pois elas podem
                flutuar rapidamente.
              </li>
              <li>
                Considere usar a função de alerta de taxa para ser notificado
                quando uma taxa de câmbio atingir um valor específico.
              </li>
              <li>
                Ao planejar viagens, converta seus gastos estimados para ter uma
                ideia clara do orçamento necessário.
              </li>
              <li>
                Para negócios internacionais, use o conversor para calcular
                preços em diferentes moedas e garantir margens de lucro
                adequadas.
              </li>
              <li>
                Lembre-se de que as taxas de câmbio online são geralmente
                melhores que as oferecidas em casas de câmbio físicas.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
