const SECTIONS = [
  {
    title: 'Éditeur du site',
    text: '6495prod — Mehdi Bouqsim. Statut : [à compléter]. SIRET : [à compléter]. Adresse : [à compléter]. Contact : 6495prod@gmail.com.',
  },
  {
    title: 'Directeur de la publication',
    text: 'Mehdi Bouqsim.',
  },
  {
    title: 'Hébergement',
    text: 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France — www.ovhcloud.com.',
  },
  {
    title: 'Propriété intellectuelle',
    text: 'Les contenus présentés sur ce site (textes, images, vidéos, logo) sont la propriété de 6495prod ou de leurs ayants droit respectifs, notamment Infoscope pour les documentaires. Toute reproduction sans autorisation est interdite.',
  },
  {
    title: 'Données personnelles',
    text: "Ce site ne dépose aucun cookie et ne collecte aucune donnée personnelle. Les vidéos YouTube ne sont chargées qu'après un clic sur le lecteur, via le domaine youtube-nocookie.com.",
  },
]

export default function LegalPage() {
  return (
    <main className="px-6 md:px-10 py-10 max-w-3xl">
      <h1 className="section-title">Mentions légales</h1>
      <div className="mt-10 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-lg font-semibold uppercase tracking-widest text-muted">
              {s.title}
            </h2>
            <p className="mt-3 leading-relaxed">{s.text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
