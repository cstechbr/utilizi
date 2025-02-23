"use client"
// import { PDFDocument } from "pdf-lib"
// import mammoth from "mammoth"

export default function ConversorPDFWord() {
  // const [pdfFile, setPdfFile] = useState<File | null>(null)
  // const [wordFile, setWordFile] = useState<File | null>(null)
  // const [convertedFile, setConvertedFile] = useState<string | null>(null)

  // const handlePDFToWord = async () => {
  //   if (!pdfFile) return

  //   try {
  //     const arrayBuffer = await pdfFile.arrayBuffer()
  //     const pdfDoc = await PDFDocument.load(arrayBuffer)
  //     const pages = pdfDoc.getPages()
  //     let text = ""

  //     for (const page of pages) {
  //       const content = await page.getTextContent()
  //       text += content.items.map((item: any) => item.str).join(" ") + "\n"
  //     }

  //     const blob = new Blob([text], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" })
  //     const url = URL.createObjectURL(blob)
  //     setConvertedFile(url)
  //   } catch (error) {
  //     console.error("Error converting PDF to Word:", error)
  //     alert("Error converting PDF to Word. Please try again.")
  //   }
  // }

  // const handleWordToPDF = async () => {
  //   if (!wordFile) return

  //   try {
  //     const arrayBuffer = await wordFile.arrayBuffer()
  //     const result = await mammoth.extractRawText({ arrayBuffer })
  //     const text = result.value

  //     const pdfDoc = await PDFDocument.create()
  //     const page = pdfDoc.addPage()
  //     page.drawText(text)

  //     const pdfBytes = await pdfDoc.save()
  //     const blob = new Blob([pdfBytes], { type: "application/pdf" })
  //     const url = URL.createObjectURL(blob)
  //     setConvertedFile(url)
  //   } catch (error) {
  //     console.error("Error converting Word to PDF:", error)
  //     alert("Error converting Word to PDF. Please try again.")
  //   }
  // }

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-4">Conversor PDF/Word</h1>
      <div className="space-y-4">
        {/* <div>
          <h2 className="text-xl font-bold mb-2">PDF para Word</h2>
          <input type="file" accept=".pdf" onChange={(e) => setPdfFile(e.target.files?.[0] || null)} className="mb-2" />
          <button
            onClick={handlePDFToWord}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            disabled={!pdfFile}
          >
            Converter PDF para Word
          </button>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Word para PDF</h2>
          <input
            type="file"
            accept=".docx,.doc"
            onChange={(e) => setWordFile(e.target.files?.[0] || null)}
            className="mb-2"
          />
          <button
            onClick={handleWordToPDF}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            disabled={!wordFile}
          >
            Converter Word para PDF
          </button>
        </div>
        {convertedFile && (
          <div>
            <h2 className="text-xl font-bold mb-2">Arquivo Convertido</h2>
            <a
              href={convertedFile}
              download={`converted_file.${pdfFile ? "docx" : "pdf"}`}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Download do Arquivo Convertido
            </a>
          </div>
        )} */}
      </div>
    </div>
  )
}

