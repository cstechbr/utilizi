import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import type { Metadata } from "next"
import { NavbarMenu } from "@/components/navmenu"
import Footer from "@/components/footer"
import Script from "next/script"
import AdBanner from "@/components/adbanner"
import { Toaster } from "sonner"
import { AdBannerAMP } from "@/components/adBannerAMP"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Utilizi Brasil",
  description: "Aqui você encontra várias ferramentas úteis para o seu dia a dia.",
  keywords: "Gerador de Lorem Ipsum, Gerador de RG, Gerador de CPF, Gerador de CNPJ, Gerador de CNH, Gerador de números aleatórios, Gerador de placa de veículo, Gerador de titulo de eleitor, Gerador de cartão de crédito, Gerador de senha, Gerador de CEP, Calculadora de IMC, Calculadora de Porcentagem, Conversor de Moedas, Conversor de dados para Json, Conversor de PDF para Word ou Word para PDF, Contador de Dias, Inverter Texto, Validador de RG, Validador de CPF, Timer, Tradutor e Decodificador Binário, Remover Acentos, Ordenador Alfabetico, Contador de Caracteres, Corretor Ortografico",
  icons: {
    icon: {
      url: "/favicon.ico",
      type: "image/x-icon",
    },
  },
  openGraph: {
    title: "Utilizi",
    description: "Aqui você encontra várias ferramentas úteis para o seu dia a dia.",
    url: "https://www.utilizibr.com.br",
    siteName: "Utilizi Brasil",
    locale: "pt_BR",
    type: "website",
  },
  verification: {
    // Substitua pelo código de verificação fornecido pelo Google AdSense
    google: "google-site-verification=f08c47fec0942fa0",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning={true}>
      <head>
        {/* Google Analytics */}
        <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=G-ZKJLJY9BQW`} />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZKJLJY9BQW');
          `}
        </Script>

        <Script async strategy="afterInteractive" custom-element="amp-ad" src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"></Script>

        {/* Google AdSense */}
        <Script
          id="google-adsense"
          strategy="afterInteractive"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
          crossOrigin="anonymous"
        />
        <meta name="google-adsense-account" content="ca-pub-3689459107369386"/>
        <Script>
            (adsbygoogle = window.adsbygoogle || []).push({});
        </Script>
      </head>
      <body suppressHydrationWarning className={inter.className}>
        <NavbarMenu />
        <main suppressHydrationWarning>{children}</main>
        <Toaster richColors position="top-right" />
        <AdBanner />
        <AdBannerAMP />
        <Footer />
      </body>
    </html>
  )
}

