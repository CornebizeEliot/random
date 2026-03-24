import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Calendar, Layers } from 'lucide-react'
import type { Space } from '@/types/database'

interface SpaceGridProps {
  spaces: Space[]
}

export function SpaceGrid({ spaces }: SpaceGridProps) {
  if (spaces.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
          <Layers className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Aucun espace de révision</h2>
        <p className="text-muted-foreground max-w-sm">
          Créez votre premier espace en uploadant un PDF ou en collant votre cours.
          L&apos;IA génèrera vos flashcards automatiquement.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {spaces.map((space) => (
        <SpaceCard key={space.id} space={space} />
      ))}
    </div>
  )
}

function SpaceCard({ space }: { space: Space }) {
  const updatedAt = new Date(space.updated_at)
  const daysSince = Math.floor((Date.now() - updatedAt.getTime()) / (1000 * 60 * 60 * 24))
  const timeLabel =
    daysSince === 0 ? "Aujourd'hui" :
    daysSince === 1 ? 'Hier' :
    `Il y a ${daysSince} jours`

  return (
    <Link href={`/space/${space.id}`}>
      <Card className="h-full hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="text-3xl">{space.emoji ?? '📚'}</div>
            <Badge variant="secondary" className="shrink-0">
              {space.flashcard_count} cartes
            </Badge>
          </div>
          <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
            {space.title}
          </h3>
          {space.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">{space.description}</p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{space.flashcard_count} flashcards</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{timeLabel}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
