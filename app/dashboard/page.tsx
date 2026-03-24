import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { SpaceGrid } from '@/components/dashboard/space-grid'
import { CreateSpaceButton } from '@/components/dashboard/create-space-button'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const [{ data: profile }, { data: spaces }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase
      .from('spaces')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false }),
  ])

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} profile={profile} />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Bonjour {profile?.full_name?.split(' ')[0] ?? 'étudiant'} 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              {spaces?.length === 0
                ? 'Créez votre premier espace de révision'
                : `${spaces?.length} espace${(spaces?.length ?? 0) > 1 ? 's' : ''} de révision`}
            </p>
          </div>
          <CreateSpaceButton plan={(profile?.plan as 'free' | 'pro') ?? 'free'} spaceCount={spaces?.length ?? 0} />
        </div>
        <SpaceGrid spaces={spaces ?? []} />
      </main>
    </div>
  )
}
