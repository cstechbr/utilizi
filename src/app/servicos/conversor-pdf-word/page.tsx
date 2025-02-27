"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PDFDocument } from "pdf-lib"
import { saveAs } from "file-saver"
import { Loader2 } from "lucide-react"

export default function ConversorPDFWord() {
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [wordFile, setWordFile] = useState<File | null>(null)
  const [isConverting, setIsConverting] = useState(false)

  const handlePDFToWord = async () => {
    if (!pdfFile) return
    setIsConverting(true)

    try {
      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)
      const pages = pdfDoc.getPages()
      let text = ""

      for (const page of pages) {
        const { width, height } = page.getSize()
        const content = await page.getTextContent()
        const pageText = content.items
          .filter((item: any) => "str" in item)
          .map((item: any) => item.str)
          .join(" ")
        text += pageText + "\n\n"
      }

      const blob = new Blob([text], { type: "text/plain;charset=utf-8" })
      saveAs(blob, "documento_convertido.txt")
    } catch (error) {
      console.error("Erro ao converter PDF para Word:", error)
      alert("Erro ao converter PDF para Word. Por favor, tente novamente.")
    } finally {
      setIsConverting(false)
    }
  }

  const handleWordToPDF = async () => {
    if (!wordFile) return
    setIsConverting(true)

    try {
      const text = await wordFile.text()
      const pdfDoc = await PDFDocument.create()
      const page = pdfDoc.addPage()
      const { width, height } = page.getSize()
      const fontSize = 12
      const margin = 50

      const lines = text.split("\n")
      let y = height - margin

      for (const line of lines) {
        if (y > margin) {
          page.drawText(line, {
            x: margin,
            y: y,
            size: fontSize,
          })
          y -= fontSize * 1.2 // Espaçamento entre linhas
        } else {
          // Se não houver mais espaço, adicione uma nova página
          const newPage = pdfDoc.addPage()
          y = height - margin
          newPage.drawText(line, {
            x: margin,
            y: y,
            size: fontSize,
          })
          y -= fontSize * 1.2
        }
      }

      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: "application/pdf" })
      saveAs(blob, "documento_convertido.pdf")
    } catch (error) {
      console.error("Erro ao converter Word para PDF:", error)
      alert("Erro ao converter Word para PDF. Por favor, tente novamente.")
    } finally {
      setIsConverting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Conversor PDF/Word</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold">PDF para Word</h2>
            <Input type="file" accept=".pdf" onChange={(e) => setPdfFile(e.target.files?.[0] || null)} />
            <Button onClick={handlePDFToWord} disabled={!pdfFile || isConverting}>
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
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Word para PDF</h2>
            <Input type="file" accept=".docx,.doc,.txt" onChange={(e) => setWordFile(e.target.files?.[0] || null)} />
            <Button onClick={handleWordToPDF} disabled={!wordFile || isConverting}>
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
        </CardContent>
      </Card>
    </div>
  )
}

