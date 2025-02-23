"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "../ui/navbar-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function NavbarMenu({ className }: { className?: string }) {
  return (
    <nav className="container mx-auto px-6 py-3 flex items-center justify-between ">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-green-800/80">Utilizi</h1>
            </Link>
          </div>
          <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-800 hover:text-gray-600">
                Home
              </Link>
          <Link href="/servicos" className="text-gray-800 hover:text-gray-600">Serviços</Link>
          </div>
          {/* <ul className="flex space-x-4">
            <li>
              <Link href="/" className="text-gray-800 hover:text-gray-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/servicos/lorem-ipsum" className="text-gray-800 hover:text-gray-600">
                Lorem Ipsum
              </Link>
            </li>
            <li>
              <Link href="/servicos/gerador-cpf" className="text-gray-800 hover:text-gray-600">
                Gerador de CPF
              </Link>
            </li>
            <li>
              <Link href="/servicos/gerador-rg" className="text-gray-800 hover:text-gray-600">
                Gerador de RG
              </Link>
            </li>
            <li>
              <Link href="/servicos/gerador-cnpj" className="text-gray-800 hover:text-gray-600">
                Gerador de CNPJ
              </Link>
            </li>
          </ul> */}
        </nav>
  );
}
