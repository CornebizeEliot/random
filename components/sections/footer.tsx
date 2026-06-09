import { Zap, Instagram, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-neon-violet to-neon-fuchsia">
            <Zap className="h-3.5 w-3.5 text-white" />
          </span>
          Lead<span className="text-gradient">Brothers</span>
        </a>

        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} LeadBrothers — Agence SMMA. Tous droits réservés.
        </p>

        <div className="flex items-center gap-4 text-white/50">
          <a href="#" aria-label="Instagram" className="transition-colors hover:text-neon-fuchsia">
            <Instagram className="h-5 w-5" />
          </a>
          <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-neon-cyan">
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:contact@leadbrothers.fr"
            aria-label="Email"
            className="transition-colors hover:text-neon-violet"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
