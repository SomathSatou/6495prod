import { useState } from 'react'

const MISSIONS = [
  {
    img: '/missions/realisation.webp',
    alt: 'Cadreur derrière une caméra sur trépied',
    title: 'Réalisation de contenu audiovisuel',
    text: "De l'écriture à la promotion, que ce soit un format court + long, un live ou un podcast, je propose un service adapté et sur-mesure.",
    width: 900,
    height: 504,
  },
  {
    img: '/missions/evenement.webp',
    alt: "Groupe réuni en extérieur lors d'un événement",
    title: "Organisation d'événement",
    text: "Que ce soit une mission régie ou bien l'organisation d'une campagne, j'apporte à hauteur d'êtres humains.",
    width: 771,
    height: 580,
  },
  {
    img: '/missions/strategie.webp',
    alt: 'Studio radio — prise de parole au micro',
    title: 'Stratégie et consulting',
    text: 'Des conseils adaptés à toutes les situations !',
    width: 900,
    height: 600,
  },
]

export default function MissionsPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <main className="px-6 md:px-10 py-10 max-w-3xl lg:max-w-6xl">
      <h1 className="section-title lg:text-5xl">Mes 3 missions</h1>
      <div aria-hidden="true" className="hidden lg:block scanimate-bars h-4 opacity-30 mt-6" />

      <div className="mt-10 grid sm:grid-cols-3 gap-6">
        {MISSIONS.map((m, i) => {
          const isOpen = open === i
          return (
            <button
              key={m.title}
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="card relative aspect-[3/4] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
            >
              <img
                src={m.img}
                alt={m.alt}
                loading="lazy"
                width={m.width}
                height={m.height}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 bg-ink/85 backdrop-blur-sm p-5 flex flex-col justify-end transition-opacity duration-300 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h2 className="font-display font-semibold uppercase tracking-widest text-accent">
                  {m.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed">{m.text}</p>
              </div>
              <span className="absolute bottom-3 right-3 text-xs font-display uppercase tracking-widest text-text/70 bg-ink/60 rounded px-2 py-1">
                {isOpen ? 'Fermer' : 'En savoir +'}
              </span>
            </button>
          )
        })}
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-xl lg:text-2xl font-semibold uppercase tracking-widest text-muted">
          CV
        </h2>
        <a
          href="/CV.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 px-6 py-3 gradient-band rounded-md font-display uppercase tracking-widest text-sm hover:opacity-90 transition-opacity"
        >
          Télécharger le CV (PDF)
        </a>
        <embed
          src="/CV.pdf"
          type="application/pdf"
          className="mt-6 w-full aspect-[210/297] rounded-lg bg-white/5 border border-white/10"
        />
      </section>
    </main>
  )
}
