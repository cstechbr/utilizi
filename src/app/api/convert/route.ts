import { NextResponse } from "next/server"
import { mkdtemp, readFile, rm, writeFile } from "fs/promises"
import { execFile } from "child_process"
import { promisify } from "util"
import { tmpdir } from "os"
import { extname, join } from "path"

const execFileAsync = promisify(execFile)

export async function POST(request: Request) {
  let temporaryDirectory: string | undefined

  try {
    const formData = await request.formData()
    const fileValue = formData.get("file")
    const conversionType = formData.get("type")

    if (!(fileValue instanceof File)) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 })
    }

    const isPdfToWord = conversionType === "pdf-to-word"
    const isWordToPdf = conversionType === "word-to-pdf"

    if (!isPdfToWord && !isWordToPdf) {
      return NextResponse.json({ error: "Tipo de conversão inválido" }, { status: 400 })
    }

    const inputExtension = isPdfToWord ? ".pdf" : extname(fileValue.name).toLowerCase()
    if (isWordToPdf && ![".doc", ".docx"].includes(inputExtension)) {
      return NextResponse.json({ error: "Envie um arquivo Word .doc ou .docx" }, { status: 400 })
    }

    const outputExtension = isPdfToWord ? "docx" : "pdf"
    const inputPath = join("", `input${inputExtension}`)
    const outputPath = join("", `input.${outputExtension}`)
    temporaryDirectory = await mkdtemp(join(tmpdir(), "utilizi-convert-"))
    const temporaryInputPath = join(temporaryDirectory, inputPath)
    const temporaryOutputPath = join(temporaryDirectory, outputPath)

    await writeFile(temporaryInputPath, Buffer.from(await fileValue.arrayBuffer()), { flag: "wx" })
    await execFileAsync("soffice", ["--headless", "--convert-to", outputExtension, temporaryInputPath, "--outdir", temporaryDirectory])
    const convertedFile = await readFile(temporaryOutputPath)

    return new NextResponse(new Uint8Array(convertedFile), {
      headers: {
        "Content-Type": isPdfToWord
          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          : "application/pdf",
        "Content-Disposition": `attachment; filename="converted.${outputExtension}"`,
      },
    })
  } catch (error) {
    console.error("Erro na conversão:", error)
    return NextResponse.json({ error: "Erro ao converter arquivo" }, { status: 500 })
  } finally {
    if (temporaryDirectory) {
      try {
        await rm(temporaryDirectory, { recursive: true, force: true })
      } catch (cleanupError) {
        console.error("Erro ao remover arquivos temporários:", cleanupError)
      }
    }
  }
}

