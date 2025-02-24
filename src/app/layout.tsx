import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { Metadata } from "next"
import { NavbarMenu } from "@/components/navmenu"
import Footer from "@/components/footer"
import Script from "next/script"
import AdBanner from "@/components/adbanner"
import { AdBannerAMP } from "@/components/adBannerAMP"
import Head from "next/head"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
title: 'Utilizi Brasil',
description: 'Aqui você encontra várias ferramentas úteis para o seu dia a dia.',
keywords: 'lorem ipsum, gerador cpf, gerador rg, gerador cnpj',
// favicon: '/cs-favicon.ico',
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
    <html lang="pt-BR">
        <Head>
            <Script async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
                crossOrigin="anonymous"
                strategy="afterInteractive"></Script>
            <Script async custom-element="amp-auto-ads" src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js"></Script>
            <amp-auto-ads type="adsense" data-ad-client="ca-pub-3689459107369386"></amp-auto-ads>
        </Head>
        <body className={inter.className}>
            <NavbarMenu />
            <main>{children}</main>
            <AdBanner />
            <AdBannerAMP />
            <Footer />
        </body>
    </html>
    )
}

