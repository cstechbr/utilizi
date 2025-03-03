import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://utilizibr.com.br"

  // Lista de todos os serviços
  const servicos = [
    "lorem-ipsum",
    "gerador-cpf",
    "gerador-rg",
    "gerador-cnpj",
    "gerador-cnh",
    "gerador-numeros-aleatorios",
    "gerador-placa-veiculo",
    "gerador-titulo-eleitor",
    "gerador-cartao-credito",
    "gerador-senha",
    "gerador-cep",
    "calculadora-imc",
    "calculadora-porcentagem",
    "conversor-moeda",
    "conversor-json",
    "conversor-pdf-word",
    "conversor-unidades",
    "contador-dias",
    "inverter-texto",
    "validador-rg",
    "validador-cpf",
    "timer",
    "tradutor-binario",
    "remover-acentos",
    "ordenador-alfabetico",
    "contador-caracteres",
    "corretor-ortografico",
  ]

  // Páginas principais
  const mainPages = ["", "servicos", "sobre", "termos-de-uso", "politica-de-privacidade"].map((route) => ({
    url: `${baseUrl}${route ? `/${route}` : ""}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }))

  // Páginas de serviços
  const servicoPages = servicos.map((servico) => ({
    url: `${baseUrl}/servicos/${servico}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [...mainPages, ...servicoPages]
}

