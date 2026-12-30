export { metadata } from "./metadata"

import { ToolCategoryPage } from "@/components/tool-category-page"

export default function ConversoresPage() {
  return <ToolCategoryPage title="Conversores" description="Converta moedas, unidades e formatos de dados ou arquivos com as ferramentas disponíveis no Utilizi BR." tools={[
    { title: "Conversor de Moedas", link: "/servicos/conversor-moeda" },
    { title: "Conversor de Unidades", link: "/servicos/conversor-unidades" },
    { title: "Conversor JSON", link: "/servicos/conversor-json" },
    { title: "Conversor PDF e Word", link: "/servicos/conversor-pdf-word" },
    { title: "Conversor de Texto para HTML", link: "/servicos/conversor-texto-html" },
  ]} />
}
