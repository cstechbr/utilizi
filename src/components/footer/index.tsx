import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-800/60 text-white py-2">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm md:text-base">
          © Copyright {new Date().getFullYear()} Utilizi BR Todos os direitos
          reservados. - Desenvolvido por: CS Tech
        </p>
        <nav aria-label="Links úteis" className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
          <Link href="/categorias/calculadoras" className="hover:underline">Calculadoras</Link>
          <Link href="/categorias/conversores" className="hover:underline">Conversores</Link>
          <Link href="/categorias/texto" className="hover:underline">Texto</Link>
          <Link href="/categorias/validadores" className="hover:underline">Validadores</Link>
          <Link href="/faq" className="hover:underline">FAQ</Link>
          <Link href="/contato" className="hover:underline">Contato</Link>
        </nav>
      </div>
    </footer>
  );
}
