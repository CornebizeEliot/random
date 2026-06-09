import type { Metadata } from 'next'
import { Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'LeadBrothers — Agence SMMA | Transformez vos clics en clients',
  description:
    "LeadBrothers est l'agence de marketing digital qui génère des leads qualifiés pour votre entreprise. Publicité Meta & Google, funnels de conversion, automatisation IA.",
  keywords: ['SMMA', 'agence marketing', 'génération de leads', 'publicité Meta', 'Google Ads', 'LeadBrothers'],
  openGraph: {
    title: 'LeadBrothers — Agence SMMA',
    description: 'Transformez vos clics en clients. Acquisition, conversion, automatisation.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${sora.variable} ${jetbrains.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
