import { CardServico } from "@/components/card-servico"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="w-full">
        <div className="h-[250px] w-full flex flex-col justify-center items-center bg-green-200 px-4">
        <h1 className="text-4xl font-bold mb-4 text-black/60">Bem-vindo ao Utilizi</h1>
        <p className="mb-4 text-black/60">Aqui você encontra várias ferramentas úteis para o seu dia a dia.</p>
        </div>
        <div className="flex h-full w-full flex-wrap gap-4 p-2 justify-center items-center my-4">
          <CardServico link="/servicos/lorem-ipsum" titulo="Gerador de Lorem Ipsum" />
          <CardServico link="/servicos/gerador-rg" titulo="Gerador de RG" />
          <CardServico link="/servicos/gerador-cpf" titulo="Gerador de CPF" />
          <CardServico link="/servicos/gerador-cnpj" titulo="Gerador de CNPJ" />
          <CardServico link="/servicos/gerador-cnh" titulo="Gerador de CNH" />
          <CardServico link="/servicos/gerador-numeros-aleatorios" titulo="Gerador de números aleatórios" />
          <CardServico link="/servicos/gerador-placa-veiculo" titulo="Gerador de placa de veículo" />
          <CardServico link="/servicos/gerador-titulo-eleitor" titulo="Gerador de titulo de eleitor" />
          <CardServico link="/servicos/gerador-cartao-credito" titulo="Gerador de cartão de crédito" />
          <CardServico link="/servicos/gerador-senha" titulo="Gerador de senha" />
          <CardServico link="/servicos/gerador-cep" titulo="Gerador de CEP" />
          <CardServico link="/servicos/calculadora-imc" titulo="Calculadora de IMC" />
          <CardServico link="/servicos/calculadora-porcentagem" titulo="Calculadora de Porcentagem" />
          <CardServico link="/servicos/conversor-moeda" titulo="Conversor de Moedas" />
          <CardServico link="/servicos/conversor-json" titulo="Conversor de dados para Json" />
          <CardServico link="/servicos/conversor-pdf-word" titulo="Conversor de PDF para Word ou Word para PDF" />
          <CardServico link="/servicos/contador-dias" titulo="Contador de Dias" />
          <CardServico link="/servicos/inverter-texto" titulo="Inverter Texto" />
          <CardServico link="/servicos/validador-rg" titulo="Validador de rg" />
          <CardServico link="/servicos/validador-cpf" titulo="Validador de CPF" />
          <CardServico link="/servicos/timer" titulo="Timer" />
          <CardServico link="/servicos/tradutor-binario" titulo="Tradutor e Decodificador Binário" />
          <CardServico link="/servicos/remover-acentos" titulo="Remover Acentos" />
          <CardServico link="/servicos/ordenador-alfabetico" titulo="Ordenador Alfabetico" />
          <CardServico link="/servicos/contador-caracteres" titulo="Contador de Caracteres" />
          <CardServico link="/servicos/corretor-ortografico" titulo="Corretor Ortografico" />
        </div>
      </main>
    </div>
  )
}



