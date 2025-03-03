import { ConversorUnidadesNovo } from "@/components/conversor-unidades/conversor-unidades-novo"

export const metadata = {
  title: "Conversor de Unidades | Utilizi Brasil",
  description:
    "Converta entre diferentes unidades de medida para matemática, cozinha, engenharia, arquitetura e mais. Ferramenta completa e gratuita.",
  keywords:
    "conversor de unidades, conversor de medidas, converter cm para m, converter kg para g, converter litros para ml, conversor de temperatura, conversor de área, conversor para cozinha, conversor para engenharia",
}

export default function ConversorUnidadesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200 px-4">
        <h1 className="text-4xl font-bold mb-4 text-black/60">Conversor de Unidades</h1>
        <p className="mb-4 text-black/60">
          Converta entre diferentes unidades de medida para diversas áreas profissionais
        </p>
      </div>
      <div className="container mx-auto py-8 px-4">
        <ConversorUnidadesNovo />
      </div>
    </div>
  )
}

