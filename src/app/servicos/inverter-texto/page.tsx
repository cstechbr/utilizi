"use client"

import { useState } from "react"
import { CopyToClipboard } from "react-copy-to-clipboard"

export default function InverterTexto() {
	const [text, setText] = useState("")
	const [invertedText, setInvertedText] = useState("")

	const handleInvert = () => {
		setInvertedText(text.split("").reverse().join(""))
	}

	return (
		<div className="w-full min-h-screen">
			<div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 mb-3 px-4">
			<h1 className="text-3xl font-bold text-green-400/80 mb-1">Inverter Texto</h1>
			<p className="mb-4 text-black/60">Aqui vocês pode inverter um texto.</p>
			</div>
			<div className="container mx-auto px-6 py-8">
				<h3 className="text-lg font-bold mb-2">Digite o texto abaixo:</h3>
			<textarea
				value={text}
				onChange={(e) => setText(e.target.value)}
				placeholder="Digite o texto aqui"
				className="w-full h-32 border rounded px-2 py-1 mb-4"
			/>
			<button onClick={handleInvert} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">
				Inverter
			</button>
			{invertedText && (
				<div className="mt-4">
					<h3 className="text-lg font-bold mb-2">Texto Invertido:</h3>
					<div className="w-full flex flex-col">

					<p className=" border rounded px-2 py-1">{invertedText}</p>
					<CopyToClipboard text={invertedText}>
						<button className="mt-2 bg-green-500 w-24 text-white px-4 py-2 rounded hover:bg-green-600">Copiar</button>
					</CopyToClipboard>
					</div>
				</div>
			)}
			</div>
		</div>
	)
}

