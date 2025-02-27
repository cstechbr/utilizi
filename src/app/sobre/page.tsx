import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Sobre() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Sobre o Utilizi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Fundado em 2023, o Utilizi é uma plataforma online que oferece uma variedade de ferramentas gratuitas para
            profissionais e estudantes de diversas áreas. Nossa missão é simplificar tarefas cotidianas e fornecer
            recursos úteis para aumentar a produtividade.
          </p>
          <p>
            O Utilizi foi criado para atender às necessidades de estudantes, profissionais de TI, empreendedores e
            qualquer pessoa que busque soluções práticas para tarefas comuns. Nossas ferramentas abrangem desde
            geradores de dados fictícios até calculadoras e conversores especializados.
          </p>
          <p>
            É importante ressaltar que todas as ferramentas e informações disponibilizadas no Utilizi são fornecidas
            apenas para fins informativos e educacionais. Não nos responsabilizamos pelo uso indevido das informações ou
            ferramentas, e recomendamos que os usuários sempre consultem profissionais qualificados para orientações
            específicas em suas áreas de atuação.
          </p>
          <p>
            O Utilizi é um projeto independente, mantido por uma equipe dedicada de desenvolvedores e entusiastas de
            tecnologia. Estamos constantemente trabalhando para melhorar nossas ferramentas existentes e adicionar novos
            recursos úteis para nossa comunidade de usuários.
          </p>
          <p>
            contato: cstechdevbr@gmail.com
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

