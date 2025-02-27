"use client"

import { useState } from "react"

export default function GeradorSenhas() {
  const [tamanho, setTamanho] = useState(12)
  const [incluirMaiusculas, setIncluirMaiusculas] = useState(true)
  const [incluirMinusculas, setIncluirMinusculas] = useState(true)
  const [incluirNumeros, setIncluirNumeros] = useState(true)
  const [incluirEspeciais, setIncluirEspeciais] = useState(true)
  const [quantidadeSenhas, setQuantidadeSenhas] = useState(1)
  const [senhasGeradas, setSenhasGeradas] = useState<string[]>([])

  const gerarSenha = () => {
    const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const minusculas = "abcdefghijklmnopqrstuvwxyz"
    const numeros = "0123456789"
    const especiais = "!@#$%&*()-+.,;?{[}]^><:"

    let caracteres = ""
    if (incluirMaiusculas) caracteres += maiusculas
    if (incluirMinusculas) caracteres += minusculas
    if (incluirNumeros) caracteres += numeros
    if (incluirEspeciais) caracteres += especiais

    const senhas = []
    for (let i = 0; i < quantidadeSenhas; i++) {
      let senha = ""
      for (let j = 0; j < tamanho; j++) {
        senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length))
      }
      senhas.push(senha)
    }

    setSenhasGeradas(senhas)
  }

  return (
    <div className="w-full min-h-screen">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
      <h1 className="text-3xl font-bold text-green-400/80 mb-1">Gerador de Senhas</h1>
      <p className="mb-4 text-black/60">Aqui vocês pode gerar senhas seguras.</p>
      </div>
      <div className="container mx-auto px-6 py-8">
      <div className="space-y-4">
        <div>
          <label className="block mb-2">Tamanho da senha (máx. 32):</label>
          <input
            type="number"
            value={tamanho}
            onChange={(e) => setTamanho(Math.min(32, Number.parseInt(e.target.value)))}
            className="border rounded px-2 py-1"
            min="1"
            max="32"
          />
        </div>
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={incluirMaiusculas}
              onChange={(e) => setIncluirMaiusculas(e.target.checked)}
              className="mr-2"
            />
            Incluir letras maiúsculas
          </label>
        </div>
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={incluirMinusculas}
              onChange={(e) => setIncluirMinusculas(e.target.checked)}
              className="mr-2"
            />
            Incluir letras minúsculas
          </label>
        </div>
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={incluirNumeros}
              onChange={(e) => setIncluirNumeros(e.target.checked)}
              className="mr-2"
            />
            Incluir números
          </label>
        </div>
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={incluirEspeciais}
              onChange={(e) => setIncluirEspeciais(e.target.checked)}
              className="mr-2"
            />
            Incluir caracteres especiais
          </label>
        </div>
        <div>
          <label className="block mb-2">Número de senhas geradas:</label>
          <input
            type="number"
            value={quantidadeSenhas}
            onChange={(e) => setQuantidadeSenhas(Number.parseInt(e.target.value))}
            className="border rounded px-2 py-1"
            min="1"
          />
        </div>
        <button onClick={gerarSenha} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Gerar Senha(s)
        </button>
        {senhasGeradas.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-2">Senhas geradas:</h2>
            <ul className="list-none list-inside">
              {senhasGeradas.map((senha, index) => (
                <li key={index} className="list-none">{senha}</li>
              ))}
            </ul>
            <button onClick={() => navigator.clipboard.writeText(senhasGeradas.join("\n"))} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-4">
              Copiar para clipboard
            </button>
            
          </div>
        )}
      </div>
      </div>
    </div>
  )
}

