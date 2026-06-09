const items = [
  'Meta Ads',
  'Google Ads',
  'TikTok Ads',
  'LinkedIn Ads',
  'Funnels',
  'CRM & Automatisation',
  'IA Générative',
  'Copywriting',
  'Landing Pages',
  'Retargeting',
  'Email Marketing',
  'Analytics',
]

export function Marquee() {
  return (
    <section className="relative border-y border-white/5 bg-night-900/60 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-night-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-night-950 to-transparent" />
      <div className="flex overflow-hidden">
        <div className="flex animate-marquee gap-12 whitespace-nowrap pr-12">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-white/40"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neon-violet" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
