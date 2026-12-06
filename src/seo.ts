import { CATEGORIES, WORKS, workBySlug, type Work } from './data/works'

export const SITE_URL = 'https://6495prod.com'

export interface Seo {
  title: string
  description: string
  canonical: string
  image: string
  ogType: 'website' | 'article' | 'video.other'
  noindex?: boolean
  jsonLd: object[]
}

const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

const STATIC_ROUTES = [
  '/',
  '/portfolio',
  '/portfolio/documentaires',
  '/portfolio/portfolio',
  '/portfolio/son',
  '/missions',
  '/infos-contact',
  '/mentions-legales',
]

export const ALL_ROUTES: string[] = [
  ...STATIC_ROUTES,
  ...WORKS.map((w) => `/portfolio/${w.category}/${w.slug}`),
]

const truncate = (text: string, max = 155) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).trimEnd() + '…'
}

const youtubeId = (url: string) =>
  url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/)?.[1]

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
})

const HOME_JSONLD: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '6495prod',
    url: SITE_URL,
    inLanguage: 'fr-FR',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#org`,
    name: '6495prod',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    email: '6495prod@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Angers',
      addressRegion: 'Pays de la Loire',
      addressCountry: 'FR',
    },
    areaServed: 'Angers',
    founder: { '@id': `${SITE_URL}/#person` },
    sameAs: [
      'https://www.instagram.com/6495_prod/',
      'https://www.youtube.com/@6495Prod',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Mehdi Bouqsim',
    jobTitle: 'Réalisateur et monteur vidéo',
    url: SITE_URL,
    worksFor: { '@id': `${SITE_URL}/#org` },
    sameAs: [
      'https://www.linkedin.com/in/mehdi-bouqsim-7870883a1',
      'https://x.com/ismehdi22',
      'https://www.tiktok.com/@ismehdi22',
    ],
  },
]

const workJsonLd = (work: Work): object[] => {
  const cat = CATEGORIES.find((c) => c.slug === work.category)!
  const jsonLd: object[] = [
    breadcrumb([
      { name: 'Accueil', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
      { name: cat.label, path: `/portfolio/${cat.slug}` },
      { name: work.title, path: `/portfolio/${work.category}/${work.slug}` },
    ]),
  ]
  for (const embed of work.embeds ?? []) {
    if (!embed.uploadDate) continue
    const id = youtubeId(embed.url)
    if (!id) continue
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: embed.title ?? work.title,
      description: work.description ?? work.title,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      uploadDate: embed.uploadDate,
      duration: embed.duration,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    })
  }
  if (work.category === 'son') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'PodcastSeries',
      name: work.title,
      description: work.description ?? work.title,
      url: work.links?.[0]?.url,
    })
  }
  return jsonLd
}

export function seoFor(path: string): Seo {
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`
  const base = { canonical, image: DEFAULT_IMAGE, ogType: 'website' as const }

  if (path === '/') {
    return {
      ...base,
      title: '6495prod — Production audiovisuelle à Angers | Mehdi Bouqsim',
      description:
        '6495prod — Mehdi Bouqsim, réalisateur et monteur vidéo à Angers : réalisation et production de documentaires, reportages, clips, podcasts et campagnes numériques.',
      jsonLd: HOME_JSONLD,
    }
  }
  if (path === '/portfolio') {
    return {
      ...base,
      title: 'Portfolio — documentaires, reportages, clips & podcasts | 6495prod',
      description:
        'Le book de 6495prod : documentaires, reportages, clips, aftermovies, campagnes numériques, podcasts et radio. Réalisation, montage et production audiovisuelle à Angers.',
      jsonLd: [
        breadcrumb([
          { name: 'Accueil', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]),
      ],
    }
  }

  const workMatch = path.match(/^\/portfolio\/([a-z]+)\/([a-z0-9-]+)$/)
  if (workMatch) {
    const work = workBySlug(workMatch[2])
    if (work && work.category === workMatch[1]) {
      const cat = CATEGORIES.find((c) => c.slug === work.category)!
      return {
        ...base,
        title: `${work.title} — ${cat.singular} | 6495prod`,
        description: truncate(
          work.description ??
            `${work.title} — ${cat.singular} du book 6495prod, production audiovisuelle à Angers.`,
        ),
        image: work.ogImage ? `${SITE_URL}${work.ogImage}` : DEFAULT_IMAGE,
        ogType: work.embeds?.length ? 'video.other' : 'article',
        jsonLd: workJsonLd(work),
      }
    }
  }

  const catMatch = path.match(/^\/portfolio\/([a-z]+)$/)
  if (catMatch) {
    const cat = CATEGORIES.find((c) => c.slug === catMatch[1])
    if (cat) {
      const titles: Record<string, string> = {
        documentaires: 'Documentaires — réalisation & montage | 6495prod',
        portfolio: 'Reportages, clips & campagnes numériques | 6495prod',
        son: 'Podcasts & radio — production audio | 6495prod',
      }
      return {
        ...base,
        title: titles[cat.slug],
        description: cat.intro,
        jsonLd: [
          breadcrumb([
            { name: 'Accueil', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
            { name: cat.label, path: `/portfolio/${cat.slug}` },
          ]),
        ],
      }
    }
  }

  if (path === '/missions') {
    return {
      ...base,
      title: 'Missions & CV — réalisation, événementiel, stratégie | 6495prod',
      description:
        "Réalisation de contenu audiovisuel, organisation d'événements, stratégie et consulting : les trois missions de 6495prod, et le CV de Mehdi Bouqsim à télécharger.",
      jsonLd: [
        breadcrumb([
          { name: 'Accueil', path: '/' },
          { name: 'Missions', path: '/missions' },
        ]),
      ],
    }
  }
  if (path === '/infos-contact') {
    return {
      ...base,
      title: 'Contact — 6495prod, production audiovisuelle à Angers',
      description:
        "Contacter 6495prod (Mehdi Bouqsim) pour un projet de réalisation, de montage ou de production audiovisuelle à Angers : e-mail, Instagram, LinkedIn, X, TikTok.",
      jsonLd: [
        breadcrumb([
          { name: 'Accueil', path: '/' },
          { name: 'Contact', path: '/infos-contact' },
        ]),
      ],
    }
  }
  if (path === '/mentions-legales') {
    return {
      ...base,
      title: 'Mentions légales | 6495prod',
      description: 'Mentions légales du site 6495prod.',
      noindex: true,
      jsonLd: [
        breadcrumb([
          { name: 'Accueil', path: '/' },
          { name: 'Mentions légales', path: '/mentions-legales' },
        ]),
      ],
    }
  }

  return {
    ...base,
    title: 'Page introuvable | 6495prod',
    description: 'Page introuvable.',
    noindex: true,
    jsonLd: [],
  }
}
