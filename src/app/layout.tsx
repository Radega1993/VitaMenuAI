import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VitaMenuAI - Planes Nutricionales Personalizados',
  description: 'Genera menús semanales personalizados con IA, recetas y lista de la compra',
  keywords: ['nutrición', 'menús', 'recetas', 'IA', 'salud', 'dieta'],
  authors: [{ name: 'VitaMenuAI Team' }],
  openGraph: {
    title: 'VitaMenuAI - Planes Nutricionales Personalizados',
    description: 'Genera menús semanales personalizados con IA, recetas y lista de la compra',
    type: 'website',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VitaMenuAI - Planes Nutricionales Personalizados',
    description: 'Genera menús semanales personalizados con IA, recetas y lista de la compra',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
