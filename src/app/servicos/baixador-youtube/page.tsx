"use client"

// import { useState } from "react"
// import { AlertCircle, Download, Video } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// interface DownloadOptions {
//   format: "video" | "audio"
//   quality: string
// }

export default function BaixadorYouTube() {
  // const [url, setUrl] = useState("")
  // const [loading, setLoading] = useState(false)
  // const [error, setError] = useState("")
  // const [downloadUrl, setDownloadUrl] = useState("")
  // const [options, setOptions] = useState<DownloadOptions>({
  //   format: "video",
  //   quality: "720p",
  // })

  // const handleDownload = async () => {
  //   try {
  //     setLoading(true)
  //     setError("")
  //     setDownloadUrl("")

  //     const response = await fetch("/api/youtube", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         url,
  //         ...options,
  //       }),
  //     })

  //     const data = await response.json()

  //     if (!response.ok) {
  //       throw new Error(data.error || "Erro ao fazer download")
  //     }

  //     setDownloadUrl(data.downloadUrl)
  //   } catch (err) {
  //     setError(err?.message || "Ocorreu um erro ao processar o download")
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  return (
    <div className="container mx-auto px-6 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {/* <Video className="h-6 w-6" /> */}
            Baixador de Vídeo do YouTube
          </CardTitle>
          <CardDescription>Baixe vídeos do YouTube em diferentes formatos e qualidades</CardDescription>
        </CardHeader>
        {/* <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="url">URL do Vídeo</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Formato</Label>
            <RadioGroup
              defaultValue={options.format}
              onValueChange={(value) => setOptions({ ...options, format: value as "video" | "audio" })}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="video" id="video" />
                <Label htmlFor="video">Vídeo</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="audio" id="audio" />
                <Label htmlFor="audio">Áudio (MP3)</Label>
              </div>
            </RadioGroup>
          </div>

          {options.format === "video" && (
            <div className="space-y-2">
              <Label>Qualidade</Label>
              <Select value={options.quality} onValueChange={(value) => setOptions({ ...options, quality: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a qualidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="144p">144p</SelectItem>
                  <SelectItem value="240p">240p</SelectItem>
                  <SelectItem value="360p">360p</SelectItem>
                  <SelectItem value="480p">480p</SelectItem>
                  <SelectItem value="720p">720p</SelectItem>
                  <SelectItem value="1080p">1080p</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <Button onClick={handleDownload} disabled={loading || !url} className="w-full">
            {loading ? (
              <span>Processando...</span>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Baixar
              </>
            )}
          </Button>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erro</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {downloadUrl && (
            <Alert>
              <Download className="h-4 w-4" />
              <AlertTitle>Download Pronto!</AlertTitle>
              <AlertDescription>
                <a href={downloadUrl} download className="text-primary hover:underline">
                  Clique aqui para baixar seu arquivo
                </a>
              </AlertDescription>
            </Alert>
          )}
        </CardContent> */}
      </Card>
    </div>
  )
}

