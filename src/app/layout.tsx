import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'

export const metadata: Metadata = {
  title: 'AchadosUSA — Marketplace de Produtos Novos e Usados',
  description: 'Encontre produtos novos e usados com os melhores preços nos EUA. Compre e venda com segurança.',
  keywords: 'marketplace, produtos, novos, usados, USA, comprar, vender',
  openGraph: {
    title: 'AchadosUSA',
    description: 'O melhor marketplace de produtos nos EUA',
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
      <body className="bg-mesh min-h-screen">
        <Navbar />
        <main className="pt-20">{children}</main>
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
