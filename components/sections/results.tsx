'use client'

import { motion } from 'framer-motion'
import { Quote, TrendingUp } from 'lucide-react'
import { SpotlightCard } from '@/components/effects/spotlight-card'

const cases = [
  {
    sector: 'Salle de sport',
    metric: '+147 inscriptions',
    period: 'en 60 jours',
    quote:
      'En deux mois, notre salle est passée de quelques contacts par semaine à un flux constant de prospects qualifiés. L’équipe est réactive et transparente.',
    author: 'Gérant, fitness club',
  },
  {
    sector: 'Courtier immobilier',
    metric: 'Coût / lead -62%',
    period: 'dès le 1er mois',
    quote:
      'Le retargeting et les nouvelles landing pages ont divisé notre coût d’acquisition par presque trois. Les rapports hebdo sont d’une clarté rare.',
    author: 'Fondateur, agence immobilière',
  },
  {
    sector: 'E-commerce',
    metric: 'ROAS x5.3',
    period: 'sur 90 jours',
    quote:
      'On a enfin une vision claire de ce qui marche. Les campagnes sont pilotées à la donnée et le chiffre d’affaires suit.',
    author: 'CEO, marque DTC',
  },
]

export function Results() {
  return (
    <section id="resultats" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-neon-cyan">
            // Résultats
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Ils nous ont fait <span className="text-gradient">confiance</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {cases.map((item, i) => (
            <motion.div
              key={item.sector}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-neon-violet/15 px-3 py-1 font-mono text-xs text-neon-violet">
                    {item.sector}
                  </span>
                  <TrendingUp className="h-4 w-4 text-green-400" />
                </div>
                <p className="mt-5 text-2xl font-bold text-gradient">{item.metric}</p>
                <p className="text-sm text-white/40">{item.period}</p>
                <Quote className="mt-5 h-5 w-5 text-white/20" />
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                  {item.quote}
                </p>
                <p className="mt-5 text-xs font-medium text-white/40">— {item.author}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
