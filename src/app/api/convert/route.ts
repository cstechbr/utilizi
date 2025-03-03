import { NextResponse } from "next/server"
import { createReadStream, createWriteStream } from "fs"
import { exec } from "child_process"
import { promisify } from "util"
import path from "path"

const execAsync = promisify(exec)

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const conversionType = formData.get("type") as string

    if (!file) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 })
    }

    // Criar nome único para o arquivo
    const fileName = `${Date.now()}-${file.name}`
    const inputPath = path.join(process.cwd(), "tmp", fileName)
    const outputPath = path.join(process.cwd(), "tmp", `converted-${fileName}`)

    // Salvar arquivo recebido
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const writeStream = createWriteStream(inputPath)
    writeStream.write(buffer)
    writeStream.end()

    // Converter arquivo usando LibreOffice (deve estar instalado no servidor)
    if (conversionType === "pdf-to-word") {
      await execAsync(`soffice --headless --convert-to docx "${inputPath}" --outdir "${path.dirname(outputPath)}"`)
      const convertedFile = createReadStream(outputPath)

      return new NextResponse(convertedFile, {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": `attachment; filename="converted.docx"`,
        },
      })
    } else {
      await execAsync(`soffice --headless --convert-to pdf "${inputPath}" --outdir "${path.dirname(outputPath)}"`)
      const convertedFile = createReadStream(outputPath)

      return new NextResponse(convertedFile, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="converted.pdf"`,
        },
      })
    }
  } catch (error) {
    console.error("Erro na conversão:", error)
    return NextResponse.json({ error: "Erro ao converter arquivo" }, { status: 500 })
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}

