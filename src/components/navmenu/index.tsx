"use client"
import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function NavbarMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="container mx-auto px-6 py-3">
      <div className="flex items-center justify-between">
        <Link href="/">
          <h1 className="text-2xl font-bold text-green-800/80">Utilizi</h1>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-gray-800 hover:text-gray-600">
            Home
          </Link>
          <Link href="/servicos" className="text-gray-800 hover:text-gray-600">
            Serviços
          </Link>
          <Link href="/sobre" className="text-gray-800 hover:text-gray-600">
            Sobre
          </Link>
          <Link href="/termos-de-uso" className="text-gray-800 hover:text-gray-600">
            Termos de Uso
          </Link>
          <Link href="/politica-de-privacidade" className="text-gray-800 hover:text-gray-600">
            Política de Privacidade
          </Link>
        </div>
        <button className="md:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden mt-4 space-y-4">
          <Link href="/" className="block text-gray-800 hover:text-gray-600">
            Home
          </Link>
          <Link href="/servicos" className="block text-gray-800 hover:text-gray-600">
            Serviços
          </Link>
          <Link href="/sobre" className="block text-gray-800 hover:text-gray-600">
            Sobre
          </Link>
          <Link href="/termos-de-uso" className="block text-gray-800 hover:text-gray-600">
            Termos de Uso
          </Link>
          <Link href="/politica-de-privacidade" className="block text-gray-800 hover:text-gray-600">
            Política de Privacidade
          </Link>
        </div>
      )}
    </nav>
  )
}

