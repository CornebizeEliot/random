'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, TrendingUp, Users, Target } from 'lucide-react'
import { ParticleField } from '@/components/effects/particle-field'
import { Typewriter } from '@/components/effects/typewriter'

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="grid-bg absolute inset-0" />
      <ParticleField />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-neon-violet/20 blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon-cyan" />
            Agence SMMA nouvelle génération
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-5xl font-bold leading-[1.08] tracking-tight md:text-6xl"
          >
            Transformez vos clics en{' '}
            <span className="text-gradient">clients</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-white/60"
          >
            LeadBrothers conçoit des machines d&apos;acquisition complètes : publicité
            ciblée, funnels de conversion et automatisation IA. Vous vous concentrez
            sur votre métier, on remplit votre agenda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-violet to-neon-fuchsia px-7 py-3.5 font-semibold shadow-lg shadow-neon-violet/30 transition-all hover:scale-105 hover:shadow-neon-fuchsia/40"
            >
              Réserver un audit gratuit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="glass rounded-full px-7 py-3.5 font-semibold text-white/80 transition-colors hover:text-white"
            >
              Découvrir nos services
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block"
        >
          <div className="glow-border animate-float rounded-2xl p-6 font-mono text-sm shadow-2xl shadow-neon-violet/20">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-white/40">leadbrothers — growth-engine</span>
            </div>
            <div className="space-y-2.5 pt-4 text-[13px]">
              <p className="text-white/40">$ leadbrothers run --client=vous</p>
              <p>
                <span className="text-neon-cyan">→</span> Audience analysée :{' '}
                <span className="text-neon-violet">128 430 profils</span>
              </p>
              <p>
                <span className="text-neon-cyan">→</span> Campagnes optimisées :{' '}
                <span className="text-green-400">ROAS x4.7</span>
              </p>
              <p>
                <span className="text-neon-cyan">→</span> Leads qualifiés ce mois :{' '}
                <span className="text-neon-fuchsia">+312</span>
              </p>
              <p className="pt-2 text-white/40">$ statut :</p>
              <p className="text-base">
                <Typewriter
                  words={[
                    'Génération de leads…',
                    'Optimisation du ROAS…',
                    'Conversion en cours…',
                    'Agenda rempli ✓',
                  ]}
                  className="text-gradient font-semibold"
                />
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { icon: TrendingUp, label: 'ROAS moyen', value: 'x4.7' },
              { icon: Users, label: 'Leads / mois', value: '300+' },
              { icon: Target, label: 'Coût / lead', value: '-58%' },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-4 text-center">
                <item.icon className="mx-auto h-5 w-5 text-neon-cyan" />
                <p className="mt-2 text-lg font-bold">{item.value}</p>
                <p className="text-xs text-white/50">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
