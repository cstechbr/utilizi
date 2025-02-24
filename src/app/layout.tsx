import type React from "react"
import "./globals.css"
import { Inter } from 'next/font/google'
import { Metadata } from "next"
import { NavbarMenu } from "@/components/navmenu"
import Footer from "@/components/footer"
import Script from "next/script"
import AdBanner from "@/components/adbanner"
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: 'Utilizi Brasil',
    description: 'Aqui você encontra várias ferramentas úteis para o seu dia a dia.',
    keywords: 'lorem ipsum, gerador cpf, gerador rg, gerador cnpj',
    // favicon: '/cs-favicon.ico',
    icons: {
        icon: {
            url: '/cs-favicon.ico',
            type: 'image/x-icon',
        },
    },
    openGraph: {
        title: 'Utilizi',
        description: 'Aqui você encontra várias ferramentas úteis para o seu dia a dia.',
        url: 'https://www.utilizibr.com.br',
        siteName: 'Utilizi Brasil',
        locale: 'pt_BR',
        type: 'website',
    },
    }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-ZKJLJY9BQW`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZKJLJY9BQW');
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* AMP Auto Ads */}
        <Script
          async
          custom-element="amp-auto-ads"
          src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js"
          strategy="afterInteractive"
        />
      </head>
      <body suppressHydrationWarning className={inter.className}>
        <NavbarMenu />
        <main>{children}</main>
        <Toaster richColors position="top-right" />
        <AdBanner />
        {/* Coloque o AdBannerAMP apenas em páginas AMP */}
        <Footer />
        <amp-auto-ads 
          type="adsense"
          data-ad-client="ca-pub-3689459107369386"
        />
      </body>
    </html>
  )
}