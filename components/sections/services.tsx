'use client'

import { motion } from 'framer-motion'
import {
  Megaphone,
  Filter,
  Bot,
  PenTool,
  BarChart3,
  Globe,
} from 'lucide-react'
import { SpotlightCard } from '@/components/effects/spotlight-card'

const services = [
  {
    icon: Megaphone,
    title: 'Publicité Meta & Google',
    description:
      'Campagnes paid hyper-ciblées sur Facebook, Instagram, Google et TikTok. Chaque euro investi est tracké et optimisé pour un ROAS maximal.',
    span: 'md:col-span-2',
  },
  {
    icon: Filter,
    title: 'Funnels de conversion',
    description:
      'Tunnels de vente complets qui transforment les visiteurs en rendez-vous qualifiés, en pilote automatique.',
    span: '',
  },
  {
    icon: Bot,
    title: 'Automatisation IA',
    description:
      'Qualification des leads, relances et prise de rendez-vous automatisées par intelligence artificielle, 24h/24.',
    span: '',
  },
  {
    icon: Globe,
    title: 'Sites & landing pages',
    description:
      "Des pages rapides, modernes et pensées pour convertir — comme celle que vous êtes en train de regarder. C'est notre vitrine technique.",
    span: 'md:col-span-2',
  },
  {
    icon: PenTool,
    title: 'Créa & copywriting',
    description:
      'Visuels, vidéos et textes publicitaires qui captent l’attention et déclenchent l’action.',
    span: '',
  },
  {
    icon: BarChart3,
    title: 'Reporting en temps réel',
    description:
      'Un dashboard clair avec vos KPIs : coût par lead, taux de conversion, retour sur investissement.',
    span: 'md:col-span-2',
  },
]

export function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-neon-cyan/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-neon-cyan">
            // Nos services
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Une machine d&apos;acquisition <span className="text-gradient">complète</span>
          </h2>
          <p className="mt-4 text-lg text-white/60">
            De la première impression publicitaire au rendez-vous dans votre agenda,
            on construit et on pilote chaque étape.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className={service.span}
            >
              <SpotlightCard className="h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-neon-violet/30 to-neon-fuchsia/20 text-neon-violet">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {service.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
