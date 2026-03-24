'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, X, Check, RotateCcw, Trophy, Brain } from 'lucide-react'
import Link from 'next/link'
import type { Space, Flashcard } from '@/types/database'
import { createClient } from '@/lib/supabase/client'
import { toast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

interface ReviewModeProps {
  space: Space
  flashcards: Flashcard[]
  userId: string
}

type SwipeDirection = 'left' | 'right' | null

// SM-2 Spaced Repetition Algorithm
function calculateNextReview(
  card: Flashcard,
  quality: 0 | 1 // 0 = didn't know, 1 = knew
): { nextReviewAt: Date; intervalDays: number; easeFactor: number } {
  const q = quality === 1 ? 5 : 2 // Map to SM-2 quality scale
  let { ease_factor: ef, interval_days: interval, review_count: n } = card

  if (q >= 3) {
    if (n === 0) interval = 1
    else if (n === 1) interval = 6
    else interval = Math.round(interval * ef)
    n += 1
  } else {
    interval = 1
    n = 0
  }

  ef = Math.max(1.3, ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))

  const nextReviewAt = new Date()
  nextReviewAt.setDate(nextReviewAt.getDate() + interval)

  return { nextReviewAt, intervalDays: interval, easeFactor: ef }
}

export function ReviewMode({ space, flashcards, userId }: ReviewModeProps) {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [swipeDir, setSwipeDir] = useState<SwipeDirection>(null)
  const [results, setResults] = useState<{ known: number; unknown: number }>({ known: 0, unknown: 0 })
  const [isDone, setIsDone] = useState(false)
  const [sessionStartTime] = useState(Date.now())

  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 0, 200], [-25, 0, 25])
  const cardOpacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5])

  // Overlay indicators
  const knewOpacity = useTransform(x, [0, 100], [0, 1])
  const didntKnowOpacity = useTransform(x, [-100, 0], [1, 0])

  const currentCard = flashcards[currentIndex]
  const progress = (currentIndex / flashcards.length) * 100

  const handleSwipe = useCallback(
    async (direction: 'left' | 'right') => {
      const knew = direction === 'right'
      setSwipeDir(direction)

      const newResults = {
        known: results.known + (knew ? 1 : 0),
        unknown: results.unknown + (knew ? 0 : 1),
      }
      setResults(newResults)

      // Update card in DB (fire and forget)
      const supabase = createClient()
      const { nextReviewAt, intervalDays, easeFactor } = calculateNextReview(
        currentCard,
        knew ? 1 : 0
      )
      supabase.from('flashcards').update({
        next_review_at: nextReviewAt.toISOString(),
        interval_days: intervalDays,
        ease_factor: easeFactor,
        review_count: currentCard.review_count + 1,
        difficulty: knew
          ? currentCard.difficulty === 'hard' ? 'medium' : currentCard.difficulty
          : currentCard.difficulty === 'easy' ? 'medium' : 'hard',
        updated_at: new Date().toISOString(),
      }).eq('id', currentCard.id).then(() => {})

      // Move to next card
      setTimeout(() => {
        setSwipeDir(null)
        setIsFlipped(false)
        x.set(0)

        if (currentIndex + 1 >= flashcards.length) {
          // Session done — save review session
          const durationSeconds = Math.round((Date.now() - sessionStartTime) / 1000)
          supabase.from('review_sessions').insert({
            user_id: userId,
            space_id: space.id,
            cards_reviewed: flashcards.length,
            cards_known: newResults.known,
            cards_unknown: newResults.unknown,
            duration_seconds: durationSeconds,
          }).then(() => {})
          setIsDone(true)
        } else {
          setCurrentIndex((i) => i + 1)
        }
      }, 350)
    },
    [currentCard, currentIndex, flashcards.length, results, sessionStartTime, space.id, userId, x]
  )

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number } }) => {
      const threshold = 100
      if (info.offset.x > threshold) handleSwipe('right')
      else if (info.offset.x < -threshold) handleSwipe('left')
      else x.set(0)
    },
    [handleSwipe, x]
  )

  if (isDone) {
    const score = Math.round((results.known / flashcards.length) * 100)
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Trophy className="h-10 w-10 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Session terminée !</h1>
            <p className="text-muted-foreground">
              Vous avez révisé {flashcards.length} flashcards de &quot;{space.title}&quot;
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-muted p-4">
              <p className="text-2xl font-bold text-primary">{score}%</p>
              <p className="text-xs text-muted-foreground">Score</p>
            </div>
            <div className="rounded-xl bg-green-500/10 p-4">
              <p className="text-2xl font-bold text-green-600">{results.known}</p>
              <p className="text-xs text-muted-foreground">Connues</p>
            </div>
            <div className="rounded-xl bg-red-500/10 p-4">
              <p className="text-2xl font-bold text-red-600">{results.unknown}</p>
              <p className="text-xs text-muted-foreground">À revoir</p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Button className="w-full gap-2" onClick={() => {
              setCurrentIndex(0)
              setIsFlipped(false)
              setResults({ known: 0, unknown: 0 })
              setIsDone(false)
            }}>
              <RotateCcw className="h-4 w-4" />
              Recommencer
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/space/${space.id}`}>
                Retour à l&apos;espace
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-4 p-4 border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/space/${space.id}`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {flashcards.length}
            </span>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-green-600 font-medium flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> {results.known}
              </span>
              <span className="text-red-600 font-medium flex items-center gap-1">
                <X className="h-3.5 w-3.5" /> {results.unknown}
              </span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </header>

      {/* Card area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Brain className="h-4 w-4" />
          <span>{space.title}</span>
          <Badge variant="outline" className="text-xs">
            {currentCard.difficulty === 'easy' ? 'Facile' : currentCard.difficulty === 'hard' ? 'Difficile' : 'Moyen'}
          </Badge>
        </div>

        {/* Swipeable card */}
        <div className="relative w-full max-w-lg h-72 perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              style={{ x, rotate, opacity: cardOpacity }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={handleDragEnd}
              animate={
                swipeDir === 'right'
                  ? { x: 500, rotate: 20, opacity: 0 }
                  : swipeDir === 'left'
                  ? { x: -500, rotate: -20, opacity: 0 }
                  : { x: 0 }
              }
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {/* "Knew it" indicator */}
              <motion.div
                className="absolute top-4 right-4 z-10 bg-green-500 text-white rounded-full px-3 py-1 text-sm font-bold rotate-12"
                style={{ opacity: knewOpacity }}
              >
                ✓ Je sais !
              </motion.div>

              {/* "Didn't know" indicator */}
              <motion.div
                className="absolute top-4 left-4 z-10 bg-red-500 text-white rounded-full px-3 py-1 text-sm font-bold -rotate-12"
                style={{ opacity: didntKnowOpacity }}
              >
                ✗ À revoir
              </motion.div>

              {/* The card itself */}
              <div
                className={cn(
                  'w-full h-full rounded-2xl border-2 bg-card shadow-xl p-8 flex flex-col items-center justify-center text-center select-none transition-colors',
                  isFlipped ? 'border-primary/30 bg-primary/5' : 'border-border'
                )}
                onClick={() => setIsFlipped((f) => !f)}
              >
                {!isFlipped ? (
                  <div className="space-y-4">
                    <Badge variant="secondary" className="text-xs">Question</Badge>
                    <p className="text-xl font-semibold leading-relaxed">{currentCard.question}</p>
                    <p className="text-xs text-muted-foreground">
                      Tapez pour révéler la réponse
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Badge className="text-xs">Réponse</Badge>
                    <p className="text-lg leading-relaxed">{currentCard.answer}</p>
                    <p className="text-xs text-muted-foreground">
                      ← Je ne sais pas · Je sais →
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hint */}
        <p className="text-xs text-muted-foreground text-center">
          Swipez à droite si vous savez · à gauche si vous ne savez pas
        </p>

        {/* Action buttons */}
        <div className="flex gap-6 mt-2">
          <Button
            variant="outline"
            size="lg"
            className="w-24 h-16 rounded-full border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-400"
            onClick={() => {
              if (!isFlipped) setIsFlipped(true)
              else handleSwipe('left')
            }}
          >
            <X className="h-6 w-6" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-24 h-16 rounded-full border-2 border-green-200 text-green-600 hover:bg-green-50 hover:border-green-400"
            onClick={() => {
              if (!isFlipped) setIsFlipped(true)
              else handleSwipe('right')
            }}
          >
            <Check className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  )
}
