"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Info } from "lucide-react"

interface ExchangeRates {
  [key: string]: {
    [key: string]: number
  }
}

interface ApiResponse {
  rates: {
    [key: string]: number
  }
  date: string
}

export default function ConversorMoeda() {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState("BRL")
  const [toCurrency, setToCurrency] = useState("USD")
  const [result, setResult] = useState<{
    fromAmount: string
    toAmount: string
    rate: number
    date: string
  } | null>(null)
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({})
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState("")

  useEffect(() => {
    fetchExchangeRates()
  }, [])

  const fetchExchangeRates = async () => {
    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD")
      const data: ApiResponse = await response.json()
      const rates = data.rates

      const newExchangeRates: ExchangeRates = {
        USD: { BRL: rates.BRL, EUR: rates.EUR },
        BRL: { USD: 1 / rates.BRL, EUR: rates.EUR / rates.BRL },
        EUR: { USD: 1 / rates.EUR, BRL: rates.BRL / rates.EUR },
      }

      setExchangeRates(newExchangeRates)
      setLastUpdate(data.date || format(new Date(), "dd/MM/yyyy"))
      setLoading(false)
    } catch (error) {
      console.error("Erro ao buscar taxas de câmbio:", error)
      setLoading(false)
    }
  }

  // Função para formatar número com pontos e vírgulas
  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  // Função para limpar a formatação do número
  const cleanNumber = (value: string) => {
    return value
      .replace(/\./g, "")
      .replace(",", ".")
      .replace(/[^\d.-]/g, "")
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Permite apenas números, vírgula e ponto
    if (/^[\d.,]*$/.test(value)) {
      setAmount(value)
    }
  }

  const handleConvert = () => {
    if (amount && fromCurrency && toCurrency && exchangeRates[fromCurrency]) {
      const cleanedAmount = cleanNumber(amount)
      const numericAmount = Number.parseFloat(cleanedAmount)

      if (!isNaN(numericAmount)) {
        const rate = exchangeRates[fromCurrency][toCurrency]
        const convertedAmount = numericAmount * rate

        setResult({
          fromAmount: formatCurrency(numericAmount, fromCurrency),
          toAmount: formatCurrency(convertedAmount, toCurrency),
          rate: rate,
          date: lastUpdate,
        })
      }
    }
  }

  const currencyNames = {
    BRL: "Real Brasileiro",
    USD: "Dólar Americano",
    EUR: "Euro",
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
        <h1 className="text-3xl font-bold text-green-800 mb-1">Conversor de Moeda</h1>
        <p className="mb-4 text-green-700">Converta valores entre diferentes moedas com taxas atualizadas.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Converter Moeda</CardTitle>
                <CardDescription>Insira o valor e selecione as moedas para conversão.</CardDescription>
              </div>
              <div className="text-sm text-muted-foreground">Data da cotação: {lastUpdate}</div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label htmlFor="amount">Valor</label>
              <Input
                id="amount"
                type="text"
                value={amount}
                onChange={handleAmountChange}
                placeholder="Digite o valor (ex: 1.000,00)"
                className="text-lg"
              />
            </div>
            <div className="flex space-x-4">
              <div className="flex-1">
                <label htmlFor="fromCurrency">De</label>
                <Select value={fromCurrency} onValueChange={setFromCurrency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a moeda" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BRL">Real (BRL)</SelectItem>
                    <SelectItem value="USD">Dólar (USD)</SelectItem>
                    <SelectItem value="EUR">Euro (EUR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <label htmlFor="toCurrency">Para</label>
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a moeda" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">Dólar (USD)</SelectItem>
                    <SelectItem value="BRL">Real (BRL)</SelectItem>
                    <SelectItem value="EUR">Euro (EUR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={handleConvert} disabled={loading} className="w-full">
              {loading ? "Carregando taxas..." : "Converter"}
            </Button>
            {result && (
              <div className="mt-4 space-y-4">
                <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl font-semibold text-green-800 mb-2">
                    {result.fromAmount} = {result.toAmount}
                  </div>
                  <div className="text-sm text-green-700">
                    <p>
                      Taxa de conversão: 1 {fromCurrency} = {result.rate.toFixed(6)} {toCurrency}
                    </p>
                    <p>Data da cotação: {result.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Info className="h-4 w-4 mt-0.5" />
                  <p>
                    Os valores são baseados nas taxas de câmbio fornecidas pelo Exchange Rate API. As cotações são
                    atualizadas regularmente durante o dia útil.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

