export { metadata } from "./metadata"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/header/page-header"

const perguntas = [
  { pergunta: "Como encontro uma ferramenta?", resposta: <>Acesse a página de <Link className="text-green-700 underline" href="/servicos">serviços</Link> e use a busca para localizar uma ferramenta pelo nome.</> },
  { pergunta: "Os números gerados para documentos são documentos oficiais?", resposta: "Não. Os geradores de documentos são destinados a dados de teste e não emitem documentos oficiais nem comprovam identidade." },
  { pergunta: "Os validadores consultam órgãos oficiais?", resposta: "Não. Os validadores conferem formato e dígitos conforme as regras implementadas na ferramenta; não consultam cadastros de órgãos públicos." },
  { pergunta: "Como envio uma dúvida ou sugestão?", resposta: <>Use a página de <Link className="text-green-700 underline" href="/contato">Contato</Link> para acessar o endereço de e-mail publicado pelo Utilizi BR.</> },
]

export default function FAQPage() {
  return (
    <div className="w-full min-h-screen">
      <PageHeader title="Perguntas Frequentes" description="Respostas sobre como encontrar e usar as ferramentas do Utilizi BR." />
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader><CardTitle>Dúvidas comuns</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            {perguntas.map(({ pergunta, resposta }) => (
              <section key={pergunta} className="space-y-2">
                <h2 className="text-lg font-semibold">{pergunta}</h2>
                <p>{resposta}</p>
              </section>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
