'use client'

import { motion } from 'framer-motion'
import { Search, Rocket, RefreshCw, Trophy } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Audit & stratégie',
    description:
      'On analyse votre marché, vos concurrents et vos canaux actuels pour bâtir un plan d’acquisition sur mesure.',
  },
  {
    icon: Rocket,
    number: '02',
    title: 'Lancement',
    description:
      'Campagnes, funnels et automatisations sont mis en ligne en moins de 14 jours. Tout est tracké dès le premier clic.',
  },
  {
    icon: RefreshCw,
    number: '03',
    title: 'Optimisation continue',
    description:
      'Tests A/B permanents sur les audiences, les créas et les pages. Les données décident, pas les intuitions.',
  },
  {
    icon: Trophy,
    number: '04',
    title: 'Scaling',
    description:
      'Une fois la machine rentable, on augmente progressivement les budgets pour multiplier vos résultats.',
  },
]

export function Process() {
  return (
    <section id="process" className="relative py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-neon-fuchsia/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-neon-cyan">
            // Notre méthode
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            4 étapes vers des résultats <span className="text-gradient">mesurables</span>
          </h2>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-[27px] top-0 hidden h-full w-px bg-gradient-to-b from-neon-violet via-neon-fuchsia to-transparent md:block" />
          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative flex gap-6 md:gap-10"
              >
                <div className="glass relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                  <step.icon className="h-6 w-6 text-neon-violet" />
                </div>
                <div className="glass flex-1 rounded-2xl p-6 transition-colors hover:border-neon-violet/30">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-neon-cyan">{step.number}</span>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
