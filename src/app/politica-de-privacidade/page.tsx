import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function PoliticaDePrivacidade() {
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
          <CardTitle>Política de Privacidade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            O Utilizi BR valoriza a privacidade de seus usuários e está
            comprometido em proteger as informações pessoais que possam ser
            coletadas durante o uso de nosso site. Esta política de privacidade
            descreve como coletamos, usamos e protegemos suas informações.
          </p>
          <h3 className="text-lg font-semibold">1. Coleta de Informações</h3>
          <p>
            O Utilizi BR coleta informações limitadas sobre os visitantes do
            site, incluindo endereços IP, tipo de navegador, páginas visitadas e
            tempo de permanência. Essas informações são usadas apenas para fins
            estatísticos e para melhorar a experiência do usuário.
          </p>
          <h3 className="text-lg font-semibold">2. Uso de Cookies</h3>
          <p>
            Utilizamos cookies e tecnologias similares para melhorar a
            funcionalidade do site e personalizar a experiência do usuário. Você
            pode controlar o uso de cookies através das configurações do seu
            navegador.
          </p>
          <h3 className="text-lg font-semibold">3. Publicidade de Terceiros</h3>
          <p>
            O Utilizi BR pode exibir anúncios fornecidos por redes de
            publicidade de terceiros. Essas redes podem usar cookies e
            tecnologias similares para coletar informações sobre suas visitas a
            este e outros sites para fornecer anúncios mais relevantes.
          </p>
          <h3 className="text-lg font-semibold">4. Proteção de Dados</h3>
          <p>
            Implementamos medidas de segurança para proteger suas informações
            contra acesso não autorizado, alteração, divulgação ou destruição.
            No entanto, nenhum método de transmissão pela Internet ou
            armazenamento eletrônico é 100% seguro.
          </p>
          <h3 className="text-lg font-semibold">
            5. Alterações na Política de Privacidade
          </h3>
          <p>
            Esta política pode ser atualizada periodicamente sem aviso prévio.
            Recomendamos que você revise esta página regularmente para se manter
            informado sobre quaisquer mudanças.
          </p>
          <p>
            Ao utilizar o Utilizi BR, você concorda com esta política de
            privacidade. Se você tiver alguma dúvida ou preocupação sobre nossa
            política, entre em contato conosco.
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
