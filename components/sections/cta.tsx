'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck, ShieldCheck, Timer } from 'lucide-react'
import { ParticleField } from '@/components/effects/particle-field'

const reassurances = [
  { icon: CalendarCheck, text: '30 min, sans engagement' },
  { icon: ShieldCheck, text: 'Plan d’action offert' },
  { icon: Timer, text: 'Réponse sous 24h' },
]

export function CTA() {
  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="glow-border relative overflow-hidden rounded-3xl p-10 text-center md:p-16"
        >
          <ParticleField />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[500px] -translate-x-1/2 rounded-full bg-neon-violet/25 blur-[100px]" />

          <div className="relative z-10">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Prêt à remplir votre <span className="text-gradient">agenda</span> ?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/60">
              Réservez votre audit gratuit : on analyse votre acquisition actuelle et on
              vous présente un plan d&apos;action concret, que vous travailliez avec nous ou non.
            </p>

            <a
              href="mailto:contact@leadbrothers.fr?subject=Audit%20gratuit%20LeadBrothers"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-violet to-neon-fuchsia px-8 py-4 text-lg font-semibold shadow-xl shadow-neon-violet/30 transition-all hover:scale-105"
            >
              Réserver mon audit gratuit
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/50">
              {reassurances.map((item) => (
                <span key={item.text} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-neon-cyan" />
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
