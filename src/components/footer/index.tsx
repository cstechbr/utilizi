export default function Footer() {
  return (
    <footer className="bg-green-800/60 text-white py-2">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm md:text-base">
          © Copyright {new Date().getFullYear()} Utilizi BR Todos os direitos
          reservados. - Desenvolvido por: CS Tech
        </p>
      </div>
    </footer>
  );
}
