export { metadata } from "./metadata"

import { ToolCategoryPage } from "@/components/tool-category-page"

export default function CalculadorasPage() {
  return <ToolCategoryPage title="Calculadoras" description="Calcule IMC, porcentagens e intervalos entre datas com ferramentas para estudos e planejamento." tools={[
    { title: "Calculadora de IMC", link: "/servicos/calculadora-imc" },
    { title: "Calculadora de Porcentagem", link: "/servicos/calculadora-porcentagem" },
    { title: "Contador de Dias", link: "/servicos/contador-dias" },
  ]} />
}
