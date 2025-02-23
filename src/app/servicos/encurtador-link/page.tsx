"use client"

import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function EncurtadorLink() {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")

  const encurtarLink = async () => {
    // Aqui você implementaria a lógica real de encurtamento de URL
    // Por simplicidade, estamos apenas simulando o encurtamento
    const simulatedShortUrl = `https://short.url/${Math.random().toString(36).substr(2, 6)}`
    setShortUrl(simulatedShortUrl)
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-4">Encurtador de Link</h1>
      <div className="space-y-4">
        <div>
          <label htmlFor="url" className="block mb-2">
            URL Original:
          </label>
          <input
            type="text"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full border rounded px-2 py-1"
            placeholder="https://www.exemplo.com/pagina-com-url-muito-longa"
          />
        </div>
        <button onClick={encurtarLink} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Encurtar Link
        </button>
        {shortUrl && (
          <div>
            <h2 className="text-xl font-bold mb-2">Link Encurtado:</h2>
            <div className="flex items-center">
              <input type="text" value={shortUrl} readOnly className="w-full border rounded-l px-2 py-1" />
              <CopyToClipboard text={shortUrl}>
                <button className="bg-green-500 text-white px-4 py-2 rounded-r hover:bg-green-600">Copiar</button>
              </CopyToClipboard>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

