import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'

// Validation schema for generated flashcards
const FlashcardSchema = z.object({
  question: z.string().min(5).max(500),
  answer: z.string().min(2).max(1000),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
})

const GeneratedSchema = z.object({
  title: z.string().optional(),
  flashcards: z.array(FlashcardSchema).min(1).max(50),
})

const SYSTEM_PROMPT = `Tu es un expert en pédagogie et en création de matériel d'apprentissage.
Ton rôle est d'analyser un texte de cours et de générer des flashcards optimisées pour la mémorisation.

RÈGLES STRICTES :
1. Génère entre 10 et 30 flashcards selon la richesse du contenu
2. Les questions doivent être précises, claires et non ambiguës
3. Les réponses doivent être concises mais complètes (1-3 phrases maximum)
4. Varie les types de questions : définitions, concepts clés, relations causales, exemples
5. Attribue un niveau de difficulté : "easy" (faits simples), "medium" (concepts), "hard" (synthèse/analyse)
6. Ne génère PAS de doublon conceptuel
7. Respecte STRICTEMENT le format JSON demandé, sans texte avant ou après

FORMAT DE RÉPONSE (JSON uniquement) :
{
  "title": "Titre suggéré du cours",
  "flashcards": [
    {
      "question": "Question claire et précise ?",
      "answer": "Réponse concise et complète.",
      "difficulty": "easy" | "medium" | "hard"
    }
  ]
}`

async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  // Dynamic import to avoid issues with server-side rendering
  const pdfParse = await import('pdf-parse').then((m) => m.default)
  const data = await pdfParse(buffer)
  return data.text
}

async function generateFlashcards(text: string): Promise<z.infer<typeof GeneratedSchema>> {
  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  // Truncate text to ~15k chars to stay within token limits
  const truncatedText = text.length > 15000 ? text.slice(0, 15000) + '\n[...texte tronqué]' : text

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Voici le texte du cours à analyser. Génère les flashcards en JSON :\n\n${truncatedText}`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Réponse IA invalide')
  }

  // Extract JSON from response (handle potential markdown code blocks)
  const jsonMatch = content.text.match(/```(?:json)?\s*([\s\S]*?)```/) ?? null
  const jsonString = jsonMatch ? jsonMatch[1] : content.text.trim()

  let parsed: unknown
  try {
    parsed = JSON.parse(jsonString)
  } catch {
    throw new Error('La réponse de l\'IA n\'est pas un JSON valide')
  }

  const validated = GeneratedSchema.safeParse(parsed)
  if (!validated.success) {
    throw new Error(`Structure JSON invalide: ${validated.error.message}`)
  }

  return validated.data
}

export async function POST(request: NextRequest) {
  try {
    // Auth check
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    // Check plan limits
    const { data: profile } = await supabase
      .from('profiles')
      .select('plan')
      .eq('id', user.id)
      .single()

    if (profile?.plan === 'free') {
      const { count } = await supabase
        .from('spaces')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)

      if ((count ?? 0) >= 3) {
        return NextResponse.json(
          { error: 'Limite du plan gratuit atteinte (3 espaces max). Passez en Pro.' },
          { status: 403 }
        )
      }
    }

    // Parse multipart form
    const formData = await request.formData()
    const title = formData.get('title')?.toString()
    const type = formData.get('type')?.toString()

    if (!title || !type) {
      return NextResponse.json({ error: 'Titre et type requis' }, { status: 400 })
    }

    let sourceText = ''

    if (type === 'pdf') {
      const file = formData.get('file') as File | null
      if (!file) {
        return NextResponse.json({ error: 'Fichier PDF manquant' }, { status: 400 })
      }

      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json({ error: 'Fichier trop volumineux (max 10 MB)' }, { status: 400 })
      }

      const buffer = Buffer.from(await file.arrayBuffer())
      sourceText = await extractTextFromPDF(buffer)

      if (sourceText.trim().length < 50) {
        return NextResponse.json(
          { error: 'Le PDF ne contient pas assez de texte extractible' },
          { status: 400 }
        )
      }
    } else if (type === 'text') {
      const text = formData.get('text')?.toString()
      if (!text || text.trim().length < 50) {
        return NextResponse.json(
          { error: 'Le texte doit contenir au moins 50 caractères' },
          { status: 400 }
        )
      }
      sourceText = text.trim()
    } else {
      return NextResponse.json({ error: 'Type invalide (pdf ou text)' }, { status: 400 })
    }

    // Generate flashcards via AI
    const generated = await generateFlashcards(sourceText)

    // Determine emoji based on suggested title (simple heuristic)
    const emojis = ['📚', '🧠', '🔬', '📐', '🌍', '⚗️', '📜', '💡', '🎯', '🔭']
    const emoji = emojis[Math.floor(Math.random() * emojis.length)]

    // Save space to DB
    const { data: space, error: spaceError } = await supabase
      .from('spaces')
      .insert({
        user_id: user.id,
        title,
        source_text: sourceText.slice(0, 5000), // Store first 5k chars
        emoji,
        flashcard_count: generated.flashcards.length,
      })
      .select()
      .single()

    if (spaceError || !space) {
      throw new Error(`Erreur création espace: ${spaceError?.message}`)
    }

    // Save flashcards in batch
    const flashcardsToInsert = generated.flashcards.map((fc) => ({
      space_id: space.id,
      user_id: user.id,
      question: fc.question,
      answer: fc.answer,
      difficulty: fc.difficulty,
      ease_factor: 2.5,
      interval_days: 1,
      review_count: 0,
    }))

    const { error: flashcardsError } = await supabase
      .from('flashcards')
      .insert(flashcardsToInsert)

    if (flashcardsError) {
      // Rollback space creation on flashcard insert failure
      await supabase.from('spaces').delete().eq('id', space.id)
      throw new Error(`Erreur sauvegarde flashcards: ${flashcardsError.message}`)
    }

    return NextResponse.json({
      spaceId: space.id,
      flashcardCount: generated.flashcards.length,
    })
  } catch (err) {
    console.error('[generate] Error:', err)
    const message = err instanceof Error ? err.message : 'Erreur interne du serveur'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
