	import { CardServico } from "@/components/card-servico";

	export default function Servicos() {
		return (
			<div className="w-full min-h-screen">
				<div className="h-[130px] w-full flex flex-col justify-center items-center bg-green-200">
					<h1 className="text-4xl font-bold mb-4 text-black/60">Serviços da Utilizi</h1>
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
					<CardServico link="/servicos/calculadora-imc" titulo="Calculadora de IMC" />
					<CardServico link="/servicos/calculadora-porcentagem" titulo="Calculadora de Porcentagem" />
					<CardServico link="/servicos/conversor-moeda" titulo="Conversor de Moedas" />
					<CardServico link="/servicos/conversor-unidades" titulo="Conversor de Unidades" />
					<CardServico link="/servicos/conversor-json" titulo="Conversor de dados para Json" />
					<CardServico link="/servicos/inverter-texto" titulo="Inverter Texto" />
					<CardServico link="/servicos/validador-cnpj" titulo="Validador de CNPJ" />
					<CardServico link="/servicos/validador-cpf" titulo="Validador de CPF" />
				</div>
			</div>
		)
	}