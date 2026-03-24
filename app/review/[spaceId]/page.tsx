import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ReviewMode } from '@/components/review/review-mode'

interface ReviewPageProps {
  params: { spaceId: string }
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const [{ data: space }, { data: flashcards }] = await Promise.all([
    supabase.from('spaces').select('*').eq('id', params.spaceId).eq('user_id', user.id).single(),
    supabase
      .from('flashcards')
      .select('*')
      .eq('space_id', params.spaceId)
      .order('next_review_at', { ascending: true, nullsFirst: true }),
  ])

  if (!space) notFound()

  if (!flashcards || flashcards.length === 0) {
    redirect(`/space/${params.spaceId}`)
  }

  // Prioritize due cards, then new cards
  const dueCards = flashcards.filter(
    (f) => !f.next_review_at || new Date(f.next_review_at) <= new Date()
  )
  const cards = dueCards.length > 0 ? dueCards : flashcards

  return <ReviewMode space={space} flashcards={cards} userId={user.id} />
}
