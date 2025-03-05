import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function Sobre() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <Image
            src="/icon-512-maskable.png"
            alt={"Utilizi BR"}
            width={"100"}
            height={"100"}
            className="rounded-full mb-2"
          />
          <CardTitle>Sobre o Utilizi BR</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Fundado em 2025, o Utilizi BR é uma plataforma online que oferece
            uma variedade de ferramentas gratuitas para profissionais e
            estudantes de diversas áreas. Nossa missão é simplificar tarefas
            cotidianas e fornecer recursos úteis para aumentar a produtividade.
          </p>
          <p>
            O Utilizi BR foi criado para atender às necessidades de estudantes,
            profissionais de TI, empreendedores e qualquer pessoa que busque
            soluções práticas para tarefas comuns. Nossas ferramentas abrangem
            desde geradores de dados fictícios até calculadoras e conversores
            especializados.
          </p>
          <p>
            É importante ressaltar que todas as ferramentas e informações
            disponibilizadas no Utilizi BR são fornecidas apenas para fins
            informativos e educacionais. Não nos responsabilizamos pelo uso
            indevido das informações ou ferramentas, e recomendamos que os
            usuários sempre consultem profissionais qualificados para
            orientações específicas em suas áreas de atuação.
          </p>
          <p>
            O Utilizi BR é um projeto independente, mantido por uma equipe
            dedicada de desenvolvedores e entusiastas de tecnologia. Estamos
            constantemente trabalhando para melhorar nossas ferramentas
            existentes e adicionar novos recursos úteis para nossa comunidade de
            usuários.
          </p>
          <p>
            contato:{" "}
            <a
              href="mailto:cstechdevbr@gmail.com"
              target="_blank"
              title="cstechdevbr@gmail.com"
            >
              cstechdevbr@gmail.com
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
