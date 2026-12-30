export { metadata } from "./metadata"

import { ToolCategoryPage } from "@/components/tool-category-page"

export default function TextoPage() {
  return <ToolCategoryPage title="Ferramentas de Texto" description="Gere, revise, conte, reorganize e transforme textos com utilitários para escrita, estudo e desenvolvimento." tools={[
    { title: "Gerador de Lorem Ipsum", link: "/servicos/lorem-ipsum" },
    { title: "Corretor Ortográfico", link: "/servicos/corretor-ortografico" },
    { title: "Contador de Caracteres", link: "/servicos/contador-caracteres" },
    { title: "Inverter Texto", link: "/servicos/inverter-texto" },
    { title: "Remover Acentos", link: "/servicos/remover-acentos" },
    { title: "Ordenador Alfabético", link: "/servicos/ordenador-alfabetico" },
    { title: "Tradutor de Código Binário", link: "/servicos/tradutor-binario" },
  ]} />
}
