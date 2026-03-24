'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { UploadForm } from '@/components/upload/upload-form'
import { toast } from '@/hooks/use-toast'

const FREE_SPACE_LIMIT = 3

interface CreateSpaceButtonProps {
  plan: 'free' | 'pro'
  spaceCount: number
}

export function CreateSpaceButton({ plan, spaceCount }: CreateSpaceButtonProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const isLimited = plan === 'free' && spaceCount >= FREE_SPACE_LIMIT

  const handleLimitReached = () => {
    toast({
      title: 'Limite atteinte',
      description: `Le plan gratuit est limité à ${FREE_SPACE_LIMIT} espaces. Passez en Pro pour un accès illimité.`,
      variant: 'destructive',
    })
  }

  const handleSuccess = (spaceId: string) => {
    setOpen(false)
    router.push(`/space/${spaceId}`)
    router.refresh()
  }

  if (isLimited) {
    return (
      <Button variant="outline" onClick={handleLimitReached} className="gap-2">
        <Lock className="h-4 w-4" />
        Nouvel espace
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvel espace
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Créer un espace de révision</DialogTitle>
          <DialogDescription>
            Uploadez un PDF ou collez votre cours. L&apos;IA générera vos flashcards automatiquement.
          </DialogDescription>
        </DialogHeader>
        <UploadForm onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  )
}
