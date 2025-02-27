"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

interface ExchangeRates {
  [key: string]: {
    [key: string]: number
  }
}

export default function ConversorMoeda() {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState("BRL")
  const [toCurrency, setToCurrency] = useState("USD")
  const [result, setResult] = useState("")
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchExchangeRates()
  }, [])

  const fetchExchangeRates = async () => {
    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD")
      const data = await response.json()
      const rates = data.rates

      const newExchangeRates: ExchangeRates = {
        USD: { BRL: rates.BRL, EUR: rates.EUR },
        BRL: { USD: 1 / rates.BRL, EUR: rates.EUR / rates.BRL },
        EUR: { USD: 1 / rates.EUR, BRL: rates.BRL / rates.EUR },
      }

      setExchangeRates(newExchangeRates)
      setLoading(false)
    } catch (error) {
      console.error("Erro ao buscar taxas de câmbio:", error)
      setLoading(false)
    }
  }

  const handleConvert = () => {
    if (amount && fromCurrency && toCurrency && exchangeRates[fromCurrency]) {
      const convertedAmount = Number.parseFloat(amount) * exchangeRates[fromCurrency][toCurrency]
      setResult(`${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`)
    }
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
        <h1 className="text-3xl font-bold text-green-800 mb-1">Conversor de Moeda</h1>
        <p className="mb-4 text-green-700">Converta valores entre diferentes moedas com taxas atualizadas.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Converter Moeda</CardTitle>
            <CardDescription>Insira o valor e selecione as moedas para conversão.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label htmlFor="amount">Valor</label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Digite o valor"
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
              <div className="mt-4 p-4 bg-green-100 rounded-md">
                <p className="text-xl font-semibold text-green-800">{result}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

