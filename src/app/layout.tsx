import type React from "react"
import "./globals.css"
import { Inter } from 'next/font/google'
import { Metadata } from "next"
import { NavbarMenu } from "@/components/navmenu"
import Footer from "@/components/footer"
import Script from "next/script"
import AdBanner from "@/components/adbanner"
import { AdBannerAMP } from "@/components/adBannerAMP"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  // ... seu metadata atual
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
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
      <body className={inter.className}>
        <NavbarMenu />
        <main>{children}</main>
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