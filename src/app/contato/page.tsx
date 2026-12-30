export { metadata } from "./metadata"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/header/page-header"

export default function ContatoPage() {
  return (
    <div className="w-full min-h-screen">
      <PageHeader title="Contato" description="Fale com a equipe do Utilizi BR para dúvidas, sugestões ou para relatar um problema." />
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader><CardTitle>Entre em contato</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p>Envie sua mensagem para o endereço de contato já divulgado na página Sobre:</p>
            <p><Link className="text-green-700 underline" href="mailto:cstechdevbr@gmail.com">cstechdevbr@gmail.com</Link></p>
            <p>Para encontrar uma ferramenta, visite a página de <Link className="text-green-700 underline" href="/servicos">serviços</Link>.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
