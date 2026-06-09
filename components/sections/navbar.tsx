'use client'

import { useState } from 'react'
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { Zap, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Méthode' },
  { href: '#resultats', label: 'Résultats' },
]

export function Navbar() {
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-night-950/85 shadow-lg shadow-neon-violet/5 backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-neon-violet via-neon-fuchsia to-neon-cyan"
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-violet to-neon-fuchsia">
            <Zap className="h-4 w-4 text-white" />
          </span>
          Lead<span className="text-gradient">Brothers</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-violet to-neon-fuchsia px-5 py-2 text-sm font-semibold transition-transform hover:scale-105"
        >
          Audit gratuit
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </nav>
    </header>
  )
}
