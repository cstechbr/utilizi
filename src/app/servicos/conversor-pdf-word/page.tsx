"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, FileText, FileIcon as FilePdf } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ConversorPDFWord() {
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [wordFile, setWordFile] = useState<File | null>(null)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")

  const handleConversion = async (file: File | null, type: "pdf-to-word" | "word-to-pdf") => {
    if (!file) return

    setIsConverting(true)
    setError("")
    setProgress(0)

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("type", type)

      // Simular progresso
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90))
      }, 500)

      const response = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      })

      clearInterval(progressInterval)

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Erro na conversão")
      }

      setProgress(100)

      // Baixar arquivo convertido
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = type === "pdf-to-word" ? "convertido.docx" : "convertido.pdf"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err: any) {
      setError(err.message || "Erro ao converter arquivo")
      setProgress(0)
    } finally {
      setIsConverting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Conversor PDF/Word</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* PDF para Word */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold">PDF para Word</h2>
            </div>
            <div className="grid gap-4">
              <Input
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="cursor-pointer"
              />
              <Button
                onClick={() => handleConversion(pdfFile, "pdf-to-word")}
                disabled={!pdfFile || isConverting}
                className="w-full"
              >
                {isConverting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Convertendo...
                  </>
                ) : (
                  "Converter PDF para Word"
                )}
              </Button>
            </div>
          </div>

          {/* Word para PDF */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FilePdf className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold">Word para PDF</h2>
            </div>
            <div className="grid gap-4">
              <Input
                type="file"
                accept=".docx,.doc,.txt"
                onChange={(e) => setWordFile(e.target.files?.[0] || null)}
                className="cursor-pointer"
              />
              <Button
                onClick={() => handleConversion(wordFile, "word-to-pdf")}
                disabled={!wordFile || isConverting}
                className="w-full"
              >
                {isConverting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Convertendo...
                  </>
                ) : (
                  "Converter Word para PDF"
                )}
              </Button>
            </div>
          </div>

          {/* Progresso e Erro */}
          {isConverting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progresso da conversão</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Informações */}
          <div className="text-sm text-muted-foreground">
            <p>Formatos suportados:</p>
            <ul className="list-disc list-inside ml-4">
              <li>PDF para Word: arquivos .pdf</li>
              <li>Word para PDF: arquivos .docx, .doc, .txt</li>
            </ul>
            <p className="mt-2">Tamanho máximo do arquivo: 10MB</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

