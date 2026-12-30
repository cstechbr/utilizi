import { ConversorUnidadesNovo } from "@/components/conversor-unidades/conversor-unidades-novo";
import { PageHeader } from "@/components/header/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Conversor de Unidades | Utilizi BR",
  description: "Converta medidas entre unidades escolhendo categoria, unidade de origem e destino. Informe um valor para consultar a equivalência.",
  keywords:
    "conversor de unidades, conversor de medidas, converter cm para m, converter kg para g, converter litros para ml, conversor de temperatura, conversor de área, conversor para cozinha, conversor para engenharia",
};

export default function ConversorUnidadesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Conversor de Unidades"
        description="Converte medidas entre unidades para estudantes, profissionais e tarefas domésticas. Escolha a categoria e as unidades, informe o valor e veja a conversão."
        showBackButton={true}
      />
      <div className="container mx-auto py-8 px-4">
        <ConversorUnidadesNovo />
        <Card className="mt-3 mb-8">
          <CardHeader>
            <CardTitle>Por que converter unidades é importante?</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              A conversão de unidades é uma habilidade essencial em muitas
              áreas:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-2">
              <li>
                Ciência e engenharia: para cálculos precisos e padronização de
                medidas
              </li>
              <li>Culinária: para adaptar receitas de diferentes países</li>
              <li>
                Viagens: para entender medidas locais de distância, temperatura,
                etc.
              </li>
              <li>
                Comércio internacional: para converter entre diferentes sistemas
                de medida
              </li>
              <li>
                Saúde e fitness: para monitorar peso, altura e outras medidas
                corporais
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Dicas para Uso Eficiente</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Familiarize-se com as unidades mais comuns em sua área de
                interesse ou trabalho.
              </li>
              <li>
                Pratique conversões mentais simples para unidades frequentemente
                usadas.
              </li>
              <li>
                Verifique sempre se as unidades são compatíveis antes de fazer
                uma conversão.
              </li>
              <li>
                Lembre-se de que algumas conversões (como temperatura) não são
                lineares e requerem fórmulas específicas.
              </li>
              <li>
                Use o conversor para verificar seus cálculos manuais e garantir
                precisão.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
