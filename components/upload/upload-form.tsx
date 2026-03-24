'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/hooks/use-toast'
import { Upload, FileText, Loader2, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UploadFormProps {
  onSuccess: (spaceId: string) => void
}

type UploadStep = 'idle' | 'uploading' | 'extracting' | 'generating' | 'saving' | 'done' | 'error'

const STEP_LABELS: Record<UploadStep, string> = {
  idle: '',
  uploading: 'Téléchargement du fichier...',
  extracting: 'Extraction du texte...',
  generating: "Génération des flashcards par l'IA...",
  saving: 'Sauvegarde en base de données...',
  done: 'Flashcards créées avec succès !',
  error: 'Une erreur est survenue',
}

const STEP_PROGRESS: Record<UploadStep, number> = {
  idle: 0,
  uploading: 20,
  extracting: 40,
  generating: 70,
  saving: 90,
  done: 100,
  error: 0,
}

export function UploadForm({ onSuccess }: UploadFormProps) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [step, setStep] = useState<UploadStep>('idle')
  const [tab, setTab] = useState('pdf')

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const f = acceptedFiles[0]
    if (f) {
      setFile(f)
      if (!title) {
        setTitle(f.name.replace(/\.pdf$/i, ''))
      }
    }
  }, [title])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    onDropRejected: (rejections) => {
      const reason = rejections[0]?.errors[0]?.code
      if (reason === 'file-too-large') {
        toast({ title: 'Fichier trop volumineux', description: 'Maximum 10 MB.', variant: 'destructive' })
      } else {
        toast({ title: 'Format non supporté', description: 'Seuls les fichiers PDF sont acceptés.', variant: 'destructive' })
      }
    },
  })

  const isSubmitting = !['idle', 'error'].includes(step)
  const canSubmit =
    title.trim().length > 0 &&
    (tab === 'pdf' ? file !== null : text.trim().length > 50)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit || isSubmitting) return

    try {
      const formData = new FormData()
      formData.append('title', title.trim())

      if (tab === 'pdf' && file) {
        setStep('uploading')
        formData.append('file', file)
        formData.append('type', 'pdf')
      } else {
        formData.append('text', text.trim())
        formData.append('type', 'text')
      }

      setStep('extracting')

      const res = await fetch('/api/spaces/generate', {
        method: 'POST',
        body: formData,
      })

      setStep('generating')

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? `Erreur serveur (${res.status})`)
      }

      setStep('saving')
      const { spaceId } = await res.json()

      setStep('done')
      toast({ title: 'Flashcards générées !', description: 'Votre espace est prêt.' })

      setTimeout(() => onSuccess(spaceId), 800)
    } catch (err) {
      setStep('error')
      toast({
        title: 'Erreur de génération',
        description: err instanceof Error ? err.message : 'Une erreur est survenue.',
        variant: 'destructive',
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="space-title">Nom de l&apos;espace *</Label>
        <Input
          id="space-title"
          placeholder="ex: Cours de Biologie - Chapitre 3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      {/* Source tabs */}
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="pdf" disabled={isSubmitting}>
            <Upload className="h-4 w-4 mr-2" />
            PDF
          </TabsTrigger>
          <TabsTrigger value="text" disabled={isSubmitting}>
            <FileText className="h-4 w-4 mr-2" />
            Texte
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pdf" className="mt-4">
          <div
            {...getRootProps()}
            className={cn(
              'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
              isDragActive
                ? 'border-primary bg-primary/5'
                : file
                ? 'border-green-500 bg-green-500/5'
                : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30',
              isSubmitting && 'pointer-events-none opacity-60'
            )}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} MB — Cliquez pour changer
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-10 w-10 text-muted-foreground/50" />
                <p className="font-medium">
                  {isDragActive ? 'Déposez votre PDF ici' : 'Glissez votre PDF ou cliquez'}
                </p>
                <p className="text-sm text-muted-foreground">PDF uniquement, max 10 MB</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="text" className="mt-4">
          <div className="space-y-2">
            <Label htmlFor="course-text">Contenu du cours</Label>
            <textarea
              id="course-text"
              className={cn(
                'flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none',
              )}
              placeholder="Collez votre cours ici... (minimum 50 caractères)"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isSubmitting}
            />
            <p className="text-xs text-muted-foreground text-right">
              {text.length} caractères
              {text.length > 0 && text.length < 50 && (
                <span className="text-destructive ml-1">(minimum 50)</span>
              )}
            </p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Progress */}
      {step !== 'idle' && (
        <div className="space-y-2">
          {step === 'error' ? (
            <div className="flex items-center gap-2 text-destructive text-sm">
              <AlertCircle className="h-4 w-4" />
              <span>{STEP_LABELS[step]}</span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {step === 'done' ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                <span className={step === 'done' ? 'text-green-600 font-medium' : ''}>
                  {STEP_LABELS[step]}
                </span>
              </div>
              <Progress value={STEP_PROGRESS[step]} className="h-2" />
            </>
          )}
        </div>
      )}

      <Button
        type="submit"
        className="w-full gap-2"
        disabled={!canSubmit || isSubmitting}
        size="lg"
      >
        {isSubmitting && step !== 'done' ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
        {isSubmitting && step !== 'done'
          ? 'Génération en cours...'
          : 'Générer les flashcards avec l\'IA'}
      </Button>
    </form>
  )
}
