# LeadBrothers — Landing Page

Landing page one-page de l'agence SMMA **LeadBrothers**. Conçue comme une vitrine technique : animations au scroll, réseau de particules interactif sur canvas, effet machine à écrire, compteurs animés, cartes avec spotlight au survol.

## Stack

- **Next.js 14** (App Router, rendu statique)
- **Tailwind CSS** — thème dark / néon custom
- **Framer Motion** — animations au scroll et transitions
- **Canvas 2D** — réseau de particules réactif à la souris
- **Lucide** — icônes

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build de production

```bash
npm run build
npm run start
```

## Structure

- `app/page.tsx` — assemblage de la page (Navbar, Hero, Marquee, Stats, Services, Process, Results, CTA, Footer)
- `components/sections/` — les sections de la page
- `components/effects/` — effets réutilisables (particules, typewriter, compteur, spotlight)
