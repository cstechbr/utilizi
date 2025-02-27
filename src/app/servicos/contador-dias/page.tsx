"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { format, differenceInCalendarDays, startOfDay } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ContadorDias() {
  const [dataInicio, setDataInicio] = useState<Date | undefined>(undefined)
  const [dataFim, setDataFim] = useState<Date | undefined>(undefined)
  const [diferenca, setDiferenca] = useState<number | null>(null)

  useEffect(() => {
    calcularDiferenca()
  }, [dataInicio, dataFim]) //Corrected dependency array

  const calcularDiferenca = () => {
    if (dataInicio && dataFim) {
      const inicio = startOfDay(dataInicio)
      const fim = startOfDay(dataFim)
      const diff = differenceInCalendarDays(fim, inicio)
      setDiferenca(Math.abs(diff))
    } else {
      setDiferenca(null)
    }
  }

  const formatarData = (date: Date) => {
    return format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
  }

  return (
    <div className="w-full min-h-screen bg-white">
    <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-800 mb-1">Contador de Dias</h1>
      <p className="mb-4 text-green-700">Aqui voce pode calcular a quantidade de dias entre duas datas</p>
    </div>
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
                    className={cn("w-full justify-start text-left font-normal", !dataInicio && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dataInicio ? format(dataInicio, "dd/MM/yyyy", { locale: ptBR }) : "Selecione uma data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dataInicio} onSelect={setDataInicio} locale={ptBR} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Data de fim</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !dataFim && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dataFim ? format(dataFim, "dd/MM/yyyy", { locale: ptBR }) : "Selecione uma data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dataFim} onSelect={setDataFim} locale={ptBR} initialFocus />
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
      </div>
    </div>
  )
}

