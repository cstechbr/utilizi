"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Pause, RotateCcw } from "lucide-react"

type TimerMode = {
  name: string
  time: number
}

type TimerModes = {
  [key: string]: TimerMode
}

const TIMER_MODES: TimerModes = {
  custom: { name: "Personalizado", time: 0 },
  pomodoro: { name: "Pomodoro", time: 25 * 60 },
  shortBreak: { name: "Pausa Curta", time: 5 * 60 },
  longBreak: { name: "Pausa Longa", time: 15 * 60 },
  study: { name: "Estudo", time: 50 * 60 },
  exercise: { name: "Exercício", time: 30 * 60 },
}

export default function Timer() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [inputMinutes, setInputMinutes] = useState("")
  const [mode, setMode] = useState("custom")

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1)
      }, 1000)
    } else if (time === 0) {
      setIsRunning(false)
    }

    return () => clearInterval(interval)
  }, [isRunning, time])

  const startTimer = () => {
    if (mode === "custom" && inputMinutes) {
      setTime(Number.parseInt(inputMinutes) * 60)
      setInputMinutes("")
    }
    setIsRunning(true)
  }

  const pauseTimer = () => {
    setIsRunning(false)
  }

  const resetTimer = () => {
    setTime(mode === "custom" ? 0 : TIMER_MODES[mode].time)
    setIsRunning(false)
    setInputMinutes("")
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const handleModeChange = (selectedMode: string) => {
    setMode(selectedMode)
    if (selectedMode !== "custom") {
      setTime(TIMER_MODES[selectedMode].time)
    } else {
      setTime(0)
    }
    setIsRunning(false)
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
        <h1 className="text-3xl font-bold text-green-800 mb-1">Timer</h1>
        <p className="mb-4 text-green-700">Controle seu tempo com diferentes modos de timer.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Timer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-6xl font-bold text-center">{formatTime(time)}</div>

            <Select value={mode} onValueChange={handleModeChange}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o modo" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(TIMER_MODES).map(([key, value]) => (
                  <SelectItem key={key} value={key}>
                    {value.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {mode === "custom" && (
              <Input
                type="number"
                placeholder="Minutos"
                value={inputMinutes}
                onChange={(e) => setInputMinutes(e.target.value)}
                min="1"
              />
            )}

            <div className="flex justify-center gap-2">
              {!isRunning ? (
                <Button onClick={startTimer} disabled={isRunning || (mode === "custom" && !inputMinutes)}>
                  <Play className="w-4 h-4 mr-2" />
                  Iniciar
                </Button>
              ) : (
                <Button onClick={pauseTimer} variant="secondary">
                  <Pause className="w-4 h-4 mr-2" />
                  Pausar
                </Button>
              )}
              <Button onClick={resetTimer} variant="destructive">
                <RotateCcw className="w-4 h-4 mr-2" />
                Resetar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

