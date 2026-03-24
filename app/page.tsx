import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Brain,
  Zap,
  BarChart3,
  Upload,
  ArrowRight,
  Sparkles,
  BookOpen,
  Target,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">StudySync AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Tarifs
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Connexion</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">
                Commencer gratuitement <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="container py-24 md:py-32 flex flex-col items-center text-center gap-8">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5" />
            Propulsé par l&apos;IA
          </Badge>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Transformez vos cours en{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              flashcards intelligentes
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Uploadez vos PDFs ou collez votre texte. L&apos;IA génère automatiquement des flashcards
            optimisées. Révisez en mode swipe avec la répétition espacée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gradient-primary text-white" asChild>
              <Link href="/auth/register">
                Essayer gratuitement <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">Voir comment ça marche</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 justify-center mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Gratuit pour commencer</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              <span>Aucune carte de crédit requise</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-purple-500" />
              <span>Résultats en 30 secondes</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container py-24 border-t">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tout ce dont vous avez besoin pour réviser
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Un workflow complet de la prise de notes à la maîtrise du sujet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Upload,
                title: 'Upload facile',
                description: 'PDF ou texte collé. Supporte tous les formats courants.',
                color: 'text-blue-500',
                bg: 'bg-blue-500/10',
              },
              {
                icon: Zap,
                title: 'Génération IA',
                description: 'Flashcards générées en secondes avec questions et réponses précises.',
                color: 'text-purple-500',
                bg: 'bg-purple-500/10',
              },
              {
                icon: BookOpen,
                title: 'Mode Swipe',
                description: 'Interface Tinder : swipez droite si vous savez, gauche pour revoir.',
                color: 'text-pink-500',
                bg: 'bg-pink-500/10',
              },
              {
                icon: BarChart3,
                title: 'Répétition espacée',
                description: 'Algorithme intelligent pour revoir les cartes au bon moment.',
                color: 'text-green-500',
                bg: 'bg-green-500/10',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col gap-4 p-6 rounded-xl border bg-card hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-lg ${feature.bg} flex items-center justify-center`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Comment ça marche ?</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { step: '01', title: 'Uploadez votre cours', description: 'PDF ou texte brut, notre système extrait le contenu automatiquement.' },
                { step: '02', title: "L'IA génère vos flashcards", description: 'En quelques secondes, des dizaines de questions/réponses pertinentes sont créées.' },
                { step: '03', title: 'Révisez et progressez', description: 'Swipez, apprenez, et suivez votre progression en temps réel.' },
              ].map((step) => (
                <div key={step.step} className="flex flex-col gap-4 text-center">
                  <div className="w-14 h-14 rounded-full gradient-primary text-white flex items-center justify-center font-bold text-lg mx-auto">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="container py-24 border-t">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tarifs simples et transparents</h2>
            <p className="text-muted-foreground text-lg">Commencez gratuitement, évoluez quand vous êtes prêt.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free */}
            <div className="flex flex-col gap-6 p-8 rounded-2xl border bg-card">
              <div>
                <h3 className="text-xl font-bold mb-1">Gratuit</h3>
                <p className="text-muted-foreground text-sm">Pour commencer</p>
              </div>
              <div className="text-4xl font-extrabold">0€<span className="text-lg font-normal text-muted-foreground">/mois</span></div>
              <ul className="flex flex-col gap-3 text-sm">
                {['3 espaces de révision', '50 flashcards / espace', 'Mode révision basique', 'Support email'].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-auto" asChild>
                <Link href="/auth/register">Commencer gratuitement</Link>
              </Button>
            </div>

            {/* Pro */}
            <div className="flex flex-col gap-6 p-8 rounded-2xl border-2 border-primary bg-primary/5 relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Populaire</Badge>
              <div>
                <h3 className="text-xl font-bold mb-1">Pro</h3>
                <p className="text-muted-foreground text-sm">Pour les étudiants sérieux</p>
              </div>
              <div className="text-4xl font-extrabold">9€<span className="text-lg font-normal text-muted-foreground">/mois</span></div>
              <ul className="flex flex-col gap-3 text-sm">
                {['Espaces illimités', 'Flashcards illimitées', 'Répétition espacée avancée', 'Export PDF', 'Support prioritaire'].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="mt-auto" asChild>
                <Link href="/auth/register">
                  Essayer Pro <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <span className="font-semibold text-foreground">StudySync AI</span>
          </div>
          <p>© {new Date().getFullYear()} StudySync AI. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Confidentialité</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">CGU</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
