import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StudySync AI — Révise plus intelligemment',
  description:
    'Transformez vos cours en flashcards interactives grâce à l\'IA. Répétition espacée, mode révision Tinder et suivi de progression.',
  keywords: ['flashcards', 'révision', 'IA', 'étudiant', 'apprentissage', 'StudySync'],
  authors: [{ name: 'StudySync AI' }],
  openGraph: {
    title: 'StudySync AI',
    description: 'Transformez vos cours en espaces de révision interactifs',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
