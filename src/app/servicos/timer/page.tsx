"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { PageHeader } from "@/components/header/page-header";

type TimerMode = {
  name: string;
  time: number;
  description: string;
  category: "study" | "exercise" | "meditation" | "custom";
};

const TIMER_MODES: TimerMode[] = [
  // Estudo
  {
    name: "Pomodoro",
    time: 25 * 60,
    description: "25 minutos de foco intenso",
    category: "study",
  },
  {
    name: "Estudo Longo",
    time: 50 * 60,
    description: "50 minutos de estudo contínuo",
    category: "study",
  },
  {
    name: "Pausa Curta",
    time: 5 * 60,
    description: "5 minutos de descanso",
    category: "study",
  },
  {
    name: "Pausa Longa",
    time: 15 * 60,
    description: "15 minutos de descanso",
    category: "study",
  },

  // Exercícios
  {
    name: "Aquecimento",
    time: 5 * 60,
    description: "Preparação para o treino",
    category: "exercise",
  },
  {
    name: "HIIT",
    time: 30 * 60,
    description: "Treino intervalado de alta intensidade",
    category: "exercise",
  },
  {
    name: "Cardio",
    time: 45 * 60,
    description: "Exercício cardiovascular",
    category: "exercise",
  },
  {
    name: "Musculação",
    time: 60 * 60,
    description: "Treino de força",
    category: "exercise",
  },
  {
    name: "Alongamento",
    time: 10 * 60,
    description: "Alongamento pós-treino",
    category: "exercise",
  },

  // Meditação
  {
    name: "Meditação Curta",
    time: 5 * 60,
    description: "Meditação rápida",
    category: "meditation",
  },
  {
    name: "Meditação Média",
    time: 10 * 60,
    description: "Meditação intermediária",
    category: "meditation",
  },
  {
    name: "Meditação Longa",
    time: 20 * 60,
    description: "Meditação profunda",
    category: "meditation",
  },

  // Personalizado
  {
    name: "Personalizado",
    time: 0,
    description: "Defina seu próprio tempo",
    category: "custom",
  },
];

export default function Timer() {
  const [activeTab, setActiveTab] = useState<
    "study" | "exercise" | "meditation" | "custom"
  >("study");
  const [selectedMode, setSelectedMode] = useState<TimerMode>(TIMER_MODES[0]);
  const [time, setTime] = useState(TIMER_MODES[0].time);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          const newTime = prevTime - 1;
          setProgress((newTime / selectedMode.time) * 100);
          return newTime;
        });
      }, 1000);
    } else if (time === 0 && isRunning) {
      setIsRunning(false);
      if (soundEnabled) {
        playAlarmSound();
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, time, selectedMode.time, soundEnabled]);

  const playAlarmSound = () => {
    const audio = new Audio("/alarm.mp3"); // Você precisa adicionar um arquivo de som
    audio.play();
  };

  const selectMode = (mode: TimerMode) => {
    setSelectedMode(mode);
    if (mode.category === "custom") {
      setTime(0);
    } else {
      setTime(mode.time);
      setProgress(100);
    }
    setIsRunning(false);
  };

  const startTimer = () => {
    if (activeTab === "custom" && inputMinutes) {
      const customTime = Number.parseInt(inputMinutes) * 60;
      setTime(customTime);
      setSelectedMode({ ...selectedMode, time: customTime });
      setInputMinutes("");
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setTime(selectedMode.time);
    setProgress(100);
    setIsRunning(false);
    setInputMinutes("");
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <PageHeader
        title="Timer"
        description="Marca intervalos de foco, treino ou meditação com modos predefinidos e tempo personalizado. Escolha uma categoria e duração e pressione Iniciar."
        showBackButton={true}
      />
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Timer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as typeof activeTab)}
            >
              <TabsList className="grid grid-cols-4 mb-6">
                <TabsTrigger value="study">Estudo</TabsTrigger>
                <TabsTrigger value="exercise">Exercício</TabsTrigger>
                <TabsTrigger value="meditation">Meditação</TabsTrigger>
                <TabsTrigger value="custom">Personalizado</TabsTrigger>
              </TabsList>

              {["study", "exercise", "meditation"].map((category) => (
                <TabsContent
                  key={category}
                  value={category}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {TIMER_MODES.filter(
                      (mode) => mode.category === category
                    ).map((mode) => (
                      <Button
                        key={mode.name}
                        variant={
                          selectedMode.name === mode.name
                            ? "default"
                            : "outline"
                        }
                        onClick={() => selectMode(mode)}
                        className="h-auto py-4"
                      >
                        <div className="text-left">
                          <div className="font-medium">{mode.name}</div>
                          <div className="text-xs opacity-70">
                            {mode.description}
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              ))}

              <TabsContent value="custom" className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Minutos"
                    value={inputMinutes}
                    onChange={(e) => setInputMinutes(e.target.value)}
                    min="1"
                  />
                  <Button onClick={startTimer} disabled={!inputMinutes}>
                    Iniciar
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            {/* Timer Display */}
            <div className="relative">
              <div className="w-48 h-48 mx-auto relative">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    className="stroke-current text-gray-200"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    className="stroke-current text-green-500"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={553}
                    strokeDashoffset={553 - (553 * progress) / 100}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-4xl font-bold">{formatTime(time)}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2">
              {!isRunning ? (
                <Button
                  onClick={startTimer}
                  disabled={activeTab === "custom" && !inputMinutes}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Iniciar
                </Button>
              ) : (
                <Button onClick={pauseTimer} variant="secondary">
                  <Pause className="w-4 h-4 mr-2" />
                  Pausar
                </Button>
              )}
              <Button onClick={resetTimer} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Resetar
              </Button>
              <Button
                variant="outline"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="w-10 p-0"
                title={soundEnabled ? "Desativar som" : "Ativar som"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Timer Info */}
            <div className="text-sm text-gray-500 text-center">
              {selectedMode.category !== "custom" && (
                <p>{selectedMode.description}</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Como Usar o Timer Eficientemente</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Escolha a categoria apropriada para sua atividade (Estudo,
                Exercício, Meditação ou Personalizado)
              </li>
              <li>
                Selecione um modo predefinido ou defina um tempo personalizado
              </li>
              <li>Inicie o timer e foque na sua tarefa até que o alarme soe</li>
              <li>
                Faça uma pausa curta entre as sessões para manter a mente fresca
              </li>
              <li>
                Use o botão de som para ativar ou desativar o alarme conforme
                sua preferência
              </li>
            </ol>
            <p className="mt-4">
              Lembre-se: A chave para um gerenciamento de tempo eficaz é a
              consistência. Use este timer regularmente para criar uma rotina
              produtiva e equilibrada.
            </p>
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>A Importância do Gerenciamento de Tempo</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Um timer eficiente é uma ferramenta essencial para melhorar a
              produtividade e o bem-estar. Aqui estão algumas razões pelas quais
              o uso de um timer pode ser benéfico:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Aumenta o foco e a concentração durante períodos de trabalho
                intenso
              </li>
              <li>
                Ajuda a evitar a procrastinação ao dividir tarefas em intervalos
                gerenciáveis
              </li>
              <li>
                Promove pausas regulares, essenciais para manter a produtividade
                a longo prazo
              </li>
              <li>
                Melhora a gestão do tempo em várias atividades, como estudo,
                exercícios e meditação
              </li>
              <li>Auxilia na criação de rotinas e hábitos saudáveis</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
