'use client'

import { useEffect, useState } from 'react'

export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1)
          setText(next)
          if (next === current) setTimeout(() => setDeleting(true), 1600)
        } else {
          const next = current.slice(0, text.length - 1)
          setText(next)
          if (next === '') {
            setDeleting(false)
            setWordIndex((i) => i + 1)
          }
        }
      },
      deleting ? 40 : 80
    )
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words])

  return (
    <span className={className}>
      {text}
      <span className="animate-pulse-glow text-neon-cyan">▌</span>
    </span>
  )
}
