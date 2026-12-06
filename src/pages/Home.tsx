import { CATEGORIES, workBySlug } from '../data/works'
import WorkCard from '../components/WorkCard'

const FEATURED_SLUGS = ['campagne-municipale-2026-trelaze', 'montagne', 'la-fin-de-leur-monde']

export default function Home() {
  const featured = FEATURED_SLUGS.map((s) => workBySlug(s)).filter((w) => w !== undefined)
  return (
    <main>
      {/* Hero — dégradé officiel de la charte + réact vidéo */}
      <section className="gradient-band px-6 md:px-10 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16">
          <div className="shrink-0 text-center">
            <video
              controls
              preload="none"
              width={540}
              height={960}
              poster="/videos/react-musee-minecraft.jpg"
              className="max-h-[70vh] w-auto rounded-lg border border-white/10 bg-black/40 inline-block"
            >
              <source src="/videos/react-musee-minecraft.mp4" type="video/mp4" />
            </video>
            <p className="mt-3 text-sm text-muted italic">
              Petit réact détente — visite du musée Minecraft.
            </p>
          </div>
          <div className="text-center lg:text-left lg:pt-8">
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
              Réalisation et production audiovisuelle à Angers
            </h1>
            <p className="font-display text-xl md:text-2xl mt-4">
              Documentaires, reportages, campagnes, podcasts.
            </p>
            <p className="mt-6 max-w-xl text-text/85 mx-auto lg:mx-0">
              6495prod est la structure de production audiovisuelle de Mehdi Bouqsim, réalisateur
              et monteur vidéo à Angers. De l'écriture à la diffusion : réalisation de
              documentaires et de reportages, clips et aftermovies, captation de lives et de
              podcasts, campagnes numériques. Productions réalisées notamment pour{' '}
              <a href="https://infoscope.live/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-text">
                Infoscope
              </a>
              .
            </p>
            <a
              href="/portfolio"
              className="inline-block mt-8 px-6 py-3 bg-ink/70 hover:bg-ink font-display uppercase tracking-widest text-sm rounded-md transition-colors"
            >
              Voir le portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Sélection */}
      <section className="px-6 md:px-10 py-14">
        <h2 className="section-title">Sélection</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {featured.map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </section>

      {/* Catégories */}
      <section className="px-6 md:px-10 pb-14">
        <div className="flex flex-wrap gap-4">
          {CATEGORIES.map((c) => (
            <a
              key={c.slug}
              href={`/portfolio/${c.slug}`}
              className="px-5 py-3 bg-surface rounded-md font-display uppercase tracking-widest text-sm hover:text-accent transition-colors"
            >
              {c.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
