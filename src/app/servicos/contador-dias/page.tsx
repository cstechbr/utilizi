"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format, differenceInCalendarDays, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/header/page-header";

export default function ContadorDias() {
  const [dataInicio, setDataInicio] = useState<Date | undefined>(undefined);
  const [dataFim, setDataFim] = useState<Date | undefined>(undefined);
  const [diferenca, setDiferenca] = useState<number | null>(null);

  useEffect(() => {
    calcularDiferenca();
  }, [dataInicio, dataFim]); //Corrected dependency array

  const calcularDiferenca = () => {
    if (dataInicio && dataFim) {
      const inicio = startOfDay(dataInicio);
      const fim = startOfDay(dataFim);
      const diff = differenceInCalendarDays(fim, inicio);
      setDiferenca(Math.abs(diff));
    } else {
      setDiferenca(null);
    }
  };

  const formatarData = (date: Date) => {
    return format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <PageHeader
        title="Contador de Dias"
        description="Conta os dias corridos entre duas datas para planejamento pessoal, prazos e estudos. Selecione a data inicial e a final para ver a diferença."
        showBackButton={true}
      />
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Escolha as datas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Data de início</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dataInicio && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dataInicio
                        ? format(dataInicio, "dd/MM/yyyy", { locale: ptBR })
                        : "Selecione uma data"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dataInicio}
                      onSelect={setDataInicio}
                      locale={ptBR}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Data de fim</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dataFim && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dataFim
                        ? format(dataFim, "dd/MM/yyyy", { locale: ptBR })
                        : "Selecione uma data"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dataFim}
                      onSelect={setDataFim}
                      locale={ptBR}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {diferenca !== null && dataInicio && dataFim && (
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-primary">
                  {diferenca} {diferenca === 1 ? "dia" : "dias"}
                </div>
                <div className="text-sm text-muted-foreground">
                  {dataInicio <= dataFim ? (
                    <>
                      De {formatarData(dataInicio)} até {formatarData(dataFim)}
                    </>
                  ) : (
                    <>
                      De {formatarData(dataFim)} até {formatarData(dataInicio)}
                    </>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que contar dias é útil?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Contar dias entre datas é uma ferramenta valiosa em várias
              situações:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>Planejamento de projetos e prazos</li>
              <li>Cálculo de idade ou tempo de serviço</li>
              <li>Contagem regressiva para eventos importantes</li>
              <li>Cálculo de durações de viagens ou estadias</li>
              <li>Análise de períodos históricos</li>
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
                Use o contador de dias para planejar prazos de projetos e
                garantir que você tenha tempo suficiente para cada etapa.
              </li>
              <li>
                Calcule a duração de contratos ou períodos de garantia para
                saber exatamente quando eles expiram.
              </li>
              <li>
                Planeje eventos futuros, como casamentos ou conferências,
                sabendo exatamente quantos dias você tem para se preparar.
              </li>
              <li>
                Use para calcular datas importantes, como aniversários de
                relacionamento ou marcos profissionais.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
