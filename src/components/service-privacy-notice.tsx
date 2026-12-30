"use client"

import { usePathname } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const disclosures: Record<string, { processing: string; external: string; storage: string }> = {
  "lorem-ipsum": { processing: "O texto de preenchimento é montado no navegador.", external: "O conteúdo não é enviado pela ferramenta a outro serviço.", storage: "O texto fica na memória desta página. Ao recarregar ou fechar a página, ele é perdido; usar Copiar envia o resultado à área de transferência do navegador." },
  "gerador-rg": { processing: "O número fictício é gerado no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O número fica apenas na página e não é persistido pelo gerador. Se Copiar for usado, o resultado vai para a área de transferência do navegador." },
  "gerador-cpf": { processing: "O CPF de teste e seus dígitos verificadores são calculados no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O resultado fica na memória da página; copiar coloca o valor na área de transferência do navegador." },
  "gerador-cnpj": { processing: "O CNPJ de teste e seus dígitos verificadores são calculados no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O resultado fica na memória da página; copiar coloca o valor na área de transferência do navegador." },
  "gerador-cnh": { processing: "O número fictício de CNH é gerado no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O resultado fica na memória da página; copiar coloca o valor na área de transferência do navegador." },
  "gerador-numeros-aleatorios": { processing: "Os números são sorteados no navegador a partir dos limites e da quantidade informados.", external: "Os valores informados e gerados não são enviados a outro serviço.", storage: "Os números ficam somente na página e não são persistidos pelo gerador." },
  "gerador-placa-veiculo": { processing: "A combinação fictícia de placa é gerada no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O resultado fica na memória da página; copiar coloca o valor na área de transferência do navegador." },
  "gerador-titulo-eleitor": { processing: "O número fictício e seus dígitos são gerados no navegador.", external: "Nenhum dado de entrada é enviado a outro serviço.", storage: "O resultado fica na memória da página; copiar coloca o valor na área de transferência do navegador." },
  "gerador-cartao-credito": { processing: "Número, validade e CVV de teste são montados no navegador.", external: "Os dados gerados não são enviados a uma operadora ou gateway de pagamento.", storage: "Os dados ficam na memória da página; os botões Copiar colocam o número na área de transferência do navegador." },
  "gerador-senha": { processing: "As senhas são montadas no navegador conforme tamanho e caracteres escolhidos.", external: "As senhas não são enviadas a outro serviço.", storage: "As senhas ficam na memória da página; usar Copiar envia o resultado à área de transferência do navegador." },
  "gerador-cep": { processing: "A seleção e a composição do CEP acontecem no navegador.", external: "A página consulta estados e municípios na API do IBGE e envia CEPs à API ViaCEP para obter os dados de endereço.", storage: "A seleção e o resultado ficam na memória da página; não são persistidos pelo gerador." },
  "calculadora-imc": { processing: "O IMC é calculado no navegador a partir das medidas informadas.", external: "Peso e altura não são enviados a outro serviço pela calculadora.", storage: "As medidas e o resultado ficam apenas na página e são perdidos ao recarregar ou fechar." },
  "calculadora-porcentagem": { processing: "O cálculo é feito no navegador.", external: "Os valores informados não são enviados a outro serviço.", storage: "Entradas e resultado ficam na memória da página e não são persistidos pela ferramenta." },
  "conversor-moeda": { processing: "A conversão do valor acontece no navegador.", external: "A página consulta taxas de referência na API pública Frankfurter; o pedido não inclui o valor digitado.", storage: "As taxas recebidas ficam em localStorage e só são reutilizadas se tiverem menos de 24 horas; o cache antigo não é apagado automaticamente. O valor digitado não é gravado pela ferramenta." },
  "conversor-json": { processing: "O objeto colado é processado e formatado como JSON no navegador.", external: "O conteúdo não é enviado a outro serviço.", storage: "O texto e o resultado ficam somente na página; não são persistidos pelo conversor." },
  "conversor-unidades": { processing: "Os cálculos de unidades são feitos no navegador.", external: "Os valores informados não são enviados a outro serviço.", storage: "As entradas e os resultados ficam na página e não são persistidos pela ferramenta." },
  "conversor-pdf-word": { processing: "O arquivo é enviado ao endpoint do próprio site e convertido no servidor com LibreOffice.", external: "O arquivo não é enviado a um serviço de conversão externo; ele é enviado ao servidor do Utilizi BR.", storage: "O endpoint usa uma pasta temporária exclusiva e tenta removê-la após a conversão ou em caso de erro. A saída é mantida em memória apenas para responder ao download." },
  "conversor-texto-html": { processing: "A conversão de parágrafos para marcação HTML ocorre no navegador.", external: "O texto não é enviado a outro serviço.", storage: "O texto e o HTML ficam na memória da página; copiar envia a saída à área de transferência do navegador." },
  "contador-dias": { processing: "A diferença entre as datas é calculada no navegador.", external: "As datas não são enviadas a outro serviço.", storage: "As datas e a contagem não são persistidas pela ferramenta." },
  "inverter-texto": { processing: "A inversão dos caracteres ocorre no navegador.", external: "O texto não é enviado a outro serviço.", storage: "A entrada e o resultado ficam na memória da página e são perdidos ao recarregar ou fechar." },
  "validador-rg": { processing: "A verificação de formato e dígitos é feita no navegador.", external: "O RG informado não é enviado a órgão público nem a outro serviço.", storage: "O número e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  "validador-cpf": { processing: "A verificação de formato e dígitos é feita no navegador.", external: "O CPF informado não é enviado a órgão público nem a outro serviço.", storage: "O número e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  "validador-cnpj": { processing: "A verificação de formato e dígitos é feita no navegador.", external: "O CNPJ informado não é enviado a órgão público nem a outro serviço.", storage: "O número e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  "validador-cnh": { processing: "A verificação de formato e dígitos é feita no navegador.", external: "A CNH informada não é enviada a órgão público nem a outro serviço.", storage: "O número e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  "validador-placa": { processing: "A checagem dos formatos antigo e Mercosul é feita no navegador.", external: "A placa informada não é enviada a bases de veículos ou a outro serviço.", storage: "A placa e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  "validador-titulo-eleitor": { processing: "A verificação de formato e dígitos é feita no navegador.", external: "O título informado não é enviado à Justiça Eleitoral nem a outro serviço.", storage: "O número e o resultado ficam apenas na página; copiar envia o número à área de transferência do navegador." },
  timer: { processing: "A contagem regressiva e os modos de tempo funcionam no navegador.", external: "A duração escolhida não é enviada a outro serviço.", storage: "O modo e a contagem não são persistidos pela ferramenta." },
  "tradutor-binario": { processing: "A codificação ou decodificação ocorre no navegador.", external: "O texto e o código binário não são enviados a outro serviço.", storage: "A entrada e a saída ficam na memória da página e não são persistidas." },
  "remover-acentos": { processing: "A remoção de acentos ocorre no navegador.", external: "O texto não é enviado a outro serviço.", storage: "A entrada e a saída ficam na memória da página; copiar envia o resultado à área de transferência do navegador." },
  "ordenador-alfabetico": { processing: "A ordenação dos itens acontece no navegador.", external: "A lista informada não é enviada a outro serviço.", storage: "A lista e o resultado ficam na página e não são persistidos pela ferramenta." },
  "contador-caracteres": { processing: "As contagens de caracteres, palavras, linhas, vogais e números são feitas no navegador.", external: "O texto não é enviado a outro serviço.", storage: "O texto e as contagens ficam somente na página e são perdidos ao recarregar ou fechar." },
  "corretor-ortografico": { processing: "A interface recebe sugestões e permite aplicá-las no navegador.", external: "O texto é enviado à API pública do LanguageTool para análise. A retenção do lado desse serviço não é controlada pelo Utilizi BR.", storage: "O Utilizi BR não grava o texto em armazenamento local; ele permanece na página enquanto ela está aberta." },
  "encurtador-link": { processing: "A página monta uma URL de exemplo no navegador.", external: "O endereço informado não é enviado a um serviço de encurtamento; a URL criada é simulada e não redireciona.", storage: "O endereço e o resultado ficam na memória da página e não são persistidos." },
}

export function ServicePrivacyNotice() {
  const pathname = usePathname()
  const slug = pathname.split("/").filter(Boolean).at(-1) ?? ""
  const disclosure = disclosures[slug]

  if (!disclosure) return null

  return (
    <section className="container mx-auto px-4 pb-8" aria-labelledby="service-privacy-title">
      <Card>
        <CardHeader><CardTitle id="service-privacy-title">Privacidade desta ferramenta</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm md:text-base">
          <p><strong>Onde processa:</strong> {disclosure.processing}</p>
          <p><strong>Envio externo:</strong> {disclosure.external}</p>
          <p><strong>Armazenamento:</strong> {disclosure.storage}</p>
          <p className="text-muted-foreground">Além da ferramenta, o site carrega scripts de Analytics, anúncios e notificações de terceiros em todas as páginas. Essas solicitações podem incluir dados técnicos de navegação. O projeto configura pageviews no Analytics, sem eventos específicos com o conteúdo dos campos.</p>
        </CardContent>
      </Card>
    </section>
  )
}
