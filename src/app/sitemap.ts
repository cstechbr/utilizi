import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilizibr.com.br"

  const servicos = [
    "calculadora-imc", "calculadora-porcentagem",
    "contador-caracteres", "contador-dias", "conversor-json", "conversor-moeda",
    "conversor-pdf-word", "conversor-texto-html", "conversor-unidades",
    "corretor-ortografico", "encurtador-link", "gerador-cartao-credito", "gerador-cep",
    "gerador-cnh", "gerador-cnpj", "gerador-cpf", "gerador-numeros-aleatorios",
    "gerador-placa-veiculo", "gerador-rg", "gerador-senha", "gerador-titulo-eleitor",
    "inverter-texto", "lorem-ipsum", "ordenador-alfabetico", "remover-acentos", "timer",
    "tradutor-binario", "validador-cnh", "validador-cnpj", "validador-cpf",
    "validador-placa", "validador-rg", "validador-titulo-eleitor",
  ]

  const mainPages = [
    "",
    "servicos",
    "sobre",
    "termos-de-uso",
    "politica-de-privacidade",
    "contato",
    "faq",
    "categorias/calculadoras",
    "categorias/conversores",
    "categorias/texto",
    "categorias/validadores",
  ].map((route) => ({
    url: `${baseUrl}${route ? `/${route}` : ""}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }))

  const servicoPages = servicos.map((servico) => ({
    url: `${baseUrl}/servicos/${servico}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [...mainPages, ...servicoPages]
}
