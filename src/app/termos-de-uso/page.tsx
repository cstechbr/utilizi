import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function TermosDeUso() {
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
          <CardTitle>Termos de Uso</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Ao acessar e utilizar o Utilizi BR, você concorda em cumprir e estar
            vinculado aos seguintes termos e condições. Se você não concordar
            com algum destes termos, por favor, não utilize nosso site.
          </p>
          <h3 className="text-lg font-semibold">1. Uso do Site</h3>
          <p>
            O Utilizi BR concede a você uma licença limitada, não exclusiva e
            não transferível para acessar e utilizar nossas ferramentas online
            para fins pessoais e não comerciais. Reservamo-nos o direito de
            modificar, suspender ou encerrar o acesso a qualquer momento, por
            qualquer motivo, sem aviso prévio.
          </p>
          <h3 className="text-lg font-semibold">
            2. Responsabilidade do Usuário
          </h3>
          <p>
            Você é responsável por todas as atividades que ocorrem sob seu uso
            do Utilizi BR. Você concorda em não usar nossas ferramentas para
            fins ilegais ou não autorizados. O Utilizi BR não se responsabiliza
            por quaisquer consequências decorrentes do uso indevido de nossas
            ferramentas.
          </p>
          <h3 className="text-lg font-semibold">
            3. Limitação de Responsabilidade
          </h3>
          <p>
            O Utilizi BR fornece suas ferramentas "como estão", sem garantias de
            qualquer tipo. Não nos responsabilizamos por quaisquer danos
            diretos, indiretos, incidentais ou consequenciais resultantes do uso
            ou incapacidade de usar nossos serviços.
          </p>
          <h3 className="text-lg font-semibold">4. Modificações dos Termos</h3>
          <p>
            O Utilizi BR reserva-se o direito de modificar estes termos de uso a
            qualquer momento. As alterações entrarão em vigor imediatamente após
            sua publicação no site. O uso continuado do Utilizi BR após tais
            modificações constitui sua aceitação dos novos termos.
          </p>
          <p>
            Ao utilizar o Utilizi BR, você reconhece ter lido, entendido e
            concordado com estes termos de uso. Se tiver alguma dúvida, entre em
            contato conosco através dos canais de comunicação disponíveis no
            site.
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
