export { metadata } from "./metadata"

import { ToolCategoryPage } from "@/components/tool-category-page"

export default function ValidadoresPage() {
  return <ToolCategoryPage title="Validadores" description="Confira a estrutura de documentos e placas para testes de formulários e sistemas." tools={[
    { title: "Validador de CPF", link: "/servicos/validador-cpf" },
    { title: "Validador de CNPJ", link: "/servicos/validador-cnpj" },
    { title: "Validador de RG", link: "/servicos/validador-rg" },
    { title: "Validador de CNH", link: "/servicos/validador-cnh" },
    { title: "Validador de Placa", link: "/servicos/validador-placa" },
    { title: "Validador de Título de Eleitor", link: "/servicos/validador-titulo-eleitor" },
  ]} />
}
