'use client'

import { motion } from 'framer-motion'
import { Counter } from '@/components/effects/counter'

const stats = [
  { to: 12, suffix: '+', label: 'Clients accompagnés' },
  { to: 4700, suffix: '+', label: 'Leads générés' },
  { to: 4.7, prefix: 'x', decimals: 1, label: 'ROAS moyen' },
  { to: 98, suffix: '%', label: 'Clients satisfaits' },
]

export function Stats() {
  return (
    <section className="relative py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="text-gradient text-4xl font-bold md:text-5xl">
              <Counter
                to={stat.to}
                suffix={stat.suffix ?? ''}
                prefix={stat.prefix ?? ''}
                decimals={stat.decimals ?? 0}
              />
            </p>
            <p className="mt-2 text-sm text-white/50">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
