// import { NextResponse } from "next/server"
// import { downlaod } from "ytdownload"
// import { unlink, readFile } from "fs/promises"

// export async function POST(req: Request) {
//   try {
//     const { url, format } = await req.json()

//     const videoPath = await downlaod(url)

//     // Lê o arquivo baixado
//     const fileContent = await readFile(videoPath)

//     // Remove o arquivo temporário
//     await unlink(videoPath)

//     // Determina o tipo de conteúdo baseado no formato
//     const contentType = format === "audio" ? "audio/mpeg" : "video/mp4"

//     // Extrai o nome do arquivo do caminho
//     const fileName = videoPath.split("/").pop() || "video.mp4"

//     // Retorna o conteúdo do arquivo como resposta
//     return new NextResponse(fileContent, {
//       headers: {
//         "Content-Type": contentType,
//         "Content-Disposition": `attachment; filename="${fileName}"`,
//       },
//     })
//   } catch (error) {
//     console.error("Erro ao baixar vídeo:", error)
//     return NextResponse.json({ error: "Erro ao processar o download do vídeo" }, { status: 500 })
//   }
// }
import { NextResponse } from "next/server"
import ytdl from "ytdl-core"

export async function POST(req: Request) {
  try {
    const { url, format } = await req.json()

    if (!ytdl.validateURL(url)) {
      return NextResponse.json({ error: "URL inválida do YouTube" }, { status: 400 })
    }

    const info = await ytdl.getInfo(url)
    const format_options: ytdl.chooseFormatOptions = {
      quality: format === "audio" ? "highestaudio" : "highest",
      filter: format === "audio" ? "audioonly" : "audioandvideo",
    }

    const format_data = ytdl.chooseFormat(info.formats, format_options)
    const title = info.videoDetails.title.replace(/[^\w\s]/gi, "")
    const extension = format === "audio" ? "mp3" : "mp4"

    const stream = ytdl(url, { format: format_data })

    // Retorna um ReadableStream para o cliente
    const readableStream = new ReadableStream({
      start(controller) {
        stream.on("data", (chunk) => controller.enqueue(chunk))
        stream.on("end", () => controller.close())
        stream.on("error", (error) => controller.error(error))
      },
    })

    return new NextResponse(readableStream, {
      headers: {
        "Content-Type": format === "audio" ? "audio/mpeg" : "video/mp4",
        "Content-Disposition": `attachment; filename="${title}.${extension}"`,
      },
    })
  } catch (error) {
    console.error("Erro ao baixar vídeo:", error)
    return NextResponse.json({ error: "Erro ao processar o download do vídeo" }, { status: 500 })
  }
}




