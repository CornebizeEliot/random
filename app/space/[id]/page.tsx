import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Play, Brain, CheckCircle2, XCircle, Layers } from 'lucide-react'

interface SpacePageProps {
  params: { id: string }
}

export default async function SpacePage({ params }: SpacePageProps) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const [{ data: space }, { data: profile }, { data: flashcards }] = await Promise.all([
    supabase.from('spaces').select('*').eq('id', params.id).eq('user_id', user.id).single(),
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase
      .from('flashcards')
      .select('*')
      .eq('space_id', params.id)
      .order('created_at', { ascending: true }),
  ])

  if (!space) notFound()

  const total = flashcards?.length ?? 0
  const mastered = flashcards?.filter((f) => f.review_count >= 3 && f.ease_factor >= 2.5).length ?? 0
  const dueToday = flashcards?.filter(
    (f) => !f.next_review_at || new Date(f.next_review_at) <= new Date()
  ).length ?? 0

  const difficultyCount = {
    easy: flashcards?.filter((f) => f.difficulty === 'easy').length ?? 0,
    medium: flashcards?.filter((f) => f.difficulty === 'medium').length ?? 0,
    hard: flashcards?.filter((f) => f.difficulty === 'hard').length ?? 0,
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} profile={profile} />
      <main className="container py-8 max-w-4xl">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6 gap-2 -ml-2">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Retour au dashboard
          </Link>
        </Button>

        {/* Space header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
          <div className="text-5xl">{space.emoji ?? '📚'}</div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{space.title}</h1>
            {space.description && (
              <p className="text-muted-foreground mb-3">{space.description}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{total} flashcards</Badge>
              {dueToday > 0 && (
                <Badge variant="default" className="bg-orange-500">
                  {dueToday} à réviser aujourd&apos;hui
                </Badge>
              )}
              {mastered > 0 && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  {mastered} maîtrisées
                </Badge>
              )}
            </div>
          </div>
          <Button size="lg" className="gap-2 shrink-0" asChild>
            <Link href={`/review/${space.id}`}>
              <Play className="h-5 w-5" />
              Commencer la révision
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: total, icon: Layers, color: 'text-blue-500' },
            { label: 'À réviser', value: dueToday, icon: Brain, color: 'text-orange-500' },
            { label: 'Maîtrisées', value: mastered, icon: CheckCircle2, color: 'text-green-500' },
            { label: 'En cours', value: total - mastered, icon: XCircle, color: 'text-purple-500' },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-2">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress bar */}
        {total > 0 && (
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progression globale</span>
                <span className="font-medium">{Math.round((mastered / total) * 100)}%</span>
              </div>
              <Progress value={(mastered / total) * 100} className="h-3" />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{mastered} maîtrisées</span>
                <span>{total - mastered} restantes</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Difficulty breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-lg font-semibold">Répartition par difficulté</h2>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              {[
                { label: 'Facile', count: difficultyCount.easy, color: 'bg-green-500' },
                { label: 'Moyen', count: difficultyCount.medium, color: 'bg-orange-500' },
                { label: 'Difficile', count: difficultyCount.hard, color: 'bg-red-500' },
              ].map((d) => (
                <div key={d.label} className="flex items-center gap-2 text-sm">
                  <div className={`w-3 h-3 rounded-full ${d.color}`} />
                  <span className="text-muted-foreground">{d.label}</span>
                  <span className="font-medium">{d.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Separator className="mb-8" />

        {/* Flashcards list preview */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Aperçu des flashcards</h2>
          <div className="space-y-3">
            {flashcards?.slice(0, 5).map((card, i) => (
              <Card key={card.id}>
                <CardContent className="py-4">
                  <div className="flex items-start gap-3">
                    <span className="text-sm font-mono text-muted-foreground w-6 shrink-0">
                      {i + 1}.
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{card.question}</p>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{card.answer}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        card.difficulty === 'easy'
                          ? 'border-green-500 text-green-600'
                          : card.difficulty === 'hard'
                          ? 'border-red-500 text-red-600'
                          : 'border-orange-500 text-orange-600'
                      }
                    >
                      {card.difficulty === 'easy' ? 'Facile' : card.difficulty === 'hard' ? 'Difficile' : 'Moyen'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
            {(flashcards?.length ?? 0) > 5 && (
              <p className="text-center text-sm text-muted-foreground py-2">
                + {(flashcards?.length ?? 0) - 5} autres flashcards
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
