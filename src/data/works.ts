/** Catégories du book — reportages et campagnes fusionnés en « Portfolio ». */
export type Category = 'documentaires' | 'portfolio' | 'son'

export const CATEGORIES: { slug: Category; label: string; singular: string; intro: string }[] = [
  {
    slug: 'documentaires',
    label: 'Documentaires',
    singular: 'Documentaire',
    intro:
      "Documentaires et longs formats auxquels 6495prod a contribué, produits par le média associatif Infoscope : films d'enquête sociale et politique tournés en Anjou et partout en France.",
  },
  {
    slug: 'portfolio',
    label: 'Portfolio',
    singular: 'Reportages & campagnes',
    intro:
      'Reportages, clips, aftermovies et campagnes numériques : réalisation vidéo, montage et contenus pour les réseaux sociaux.',
  },
  {
    slug: 'son',
    label: 'Podcasts & Radio',
    singular: 'Podcast & radio',
    intro:
      'Podcasts, émissions en direct et radio : production audio, animation et chroniques.',
  },
]

export interface WorkEmbed {
  url: string
  title?: string
  uploadDate?: string
  duration?: string
}

export interface Work {
  slug: string
  title: string
  year?: number
  category: Category
  /** Rôle du client sur l'œuvre (réalisation, montage, prod, stratégie numérique…) */
  role?: string
  /** Texte de contexte affiché sur la page œuvre */
  description?: string
  /** Embeds média : YouTube/Vimeo/Twitch/iframe générique */
  embeds?: WorkEmbed[]
  /** Images (chemins dans /public/works/) */
  images?: string[]
  /** Dimensions intrinsèques de la première image (webp) */
  imageSize?: [number, number]
  /** Chemin de l'image d'origine (jpg/png) utilisée en og:image */
  ogImage?: string
  /** Liens externes (Infoscope, plateformes…) */
  links?: { label: string; url: string }[]
}

const INFOSCOPE = { label: 'Voir sur Infoscope', url: 'https://infoscope.live/' }

export const WORKS: Work[] = [
  // ——— Documentaires ———
  {
    slug: 'un-pognon-de-dingue',
    images: ['/thumbs/un-pognon-de-dingue.webp'],
    imageSize: [640, 480],
    ogImage: '/thumbs/un-pognon-de-dingue.jpg',
    title: 'Un Pognon de Dingue',
    year: 2021,
    category: 'documentaires',
    description:
      "Documentaire long format (1 h 21) produit par Infoscope et sorti en octobre 2021. Le film revient sur les conditions sociales, économiques et politiques qui ont permis l'ascension d'Emmanuel Macron jusqu'à l'Élysée en 2017, à travers les analyses de Monique Pinçon-Charlot, Fabien Gay, Bernard Friot, Franck Lepage, Benjamin Amar, Denis Durand, Camille Herlin-Giret, Olivier Morin et Karl Ghazi.",
    embeds: [
      {
        url: 'https://www.youtube.com/embed/pDgsQ3DwLMs',
        uploadDate: '2021-10-22T09:00:28-07:00',
        duration: 'PT81M18S',
      },
    ],
    links: [{ label: 'YouTube', url: 'https://youtu.be/pDgsQ3DwLMs' }, INFOSCOPE],
  },
  {
    slug: 'nous-sommes-en-guerre',
    images: ['/thumbs/nous-sommes-en-guerre.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/nous-sommes-en-guerre.jpg',
    title: 'Nous Sommes En Guerre',
    year: 2021,
    category: 'documentaires',
    description:
      'Série documentaire en trois épisodes produite par Infoscope pendant la pandémie de Covid-19. « La Débâcle » dresse l\'état des lieux du monde de la santé à travers quatorze témoignages de soignants et d\'agents du service public. « Lauriane » suit la mobilisation de sapeurs-pompiers du Maine-et-Loire pour faire reconnaître en accident de service le suicide de leur collègue. « Diviser et Régner » interroge les suites sociales et politiques de la crise sanitaire à la veille de la présidentielle de 2022.',
    embeds: [
      {
        url: 'https://www.youtube.com/embed/hoeFcV4LICk',
        title: 'Nous Sommes En Guerre — épisode 1 : La Débâcle',
        uploadDate: '2022-07-15T09:00:13-07:00',
        duration: 'PT51M5S',
      },
      {
        url: 'https://www.youtube.com/embed/2MrNAhgOgWg',
        title: 'Nous Sommes En Guerre — épisode 2 : Lauriane',
        uploadDate: '2022-09-01T10:00:12-07:00',
        duration: 'PT47M21S',
      },
      {
        url: 'https://www.youtube.com/embed/J-cdmnGynuY',
        title: 'Nous Sommes En Guerre — épisode 3 : Diviser et Régner',
        uploadDate: '2022-11-04T10:00:11-07:00',
        duration: 'PT46M23S',
      },
    ],
    links: [INFOSCOPE],
  },
  {
    slug: 'la-fin-de-leur-monde',
    images: ['/thumbs/la-fin-de-leur-monde.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/la-fin-de-leur-monde.jpg',
    title: 'La fin de leur monde (ça arrive près de chez vous)',
    year: 2025,
    category: 'documentaires',
    description:
      "Documentaire d'Infoscope (1 h 12) sorti en novembre 2025. Des législatives du 7 juillet à la Fête de l'Humanité, le film reprend la route à la rencontre de celles et ceux qui militent, parfois pour la première fois, et revient sur la censure du gouvernement et la mobilisation des salariés de Michelin.",
    embeds: [
      {
        url: 'https://www.youtube.com/embed/zKj2hS8ah_Y',
        uploadDate: '2025-11-19T10:00:06-08:00',
        duration: 'PT71M59S',
      },
    ],
    links: [{ label: 'YouTube', url: 'https://youtu.be/zKj2hS8ah_Y' }, INFOSCOPE],
  },

  // ——— Portfolio (reportages & campagnes) ———
  {
    slug: 'campagne-municipale-2026-trelaze',
    title: 'Campagne municipale 2026 — Trélazé',
    year: 2026,
    category: 'portfolio',
    images: ['/thumbs/trelaze.webp'],
    imageSize: [500, 500],
    ogImage: '/thumbs/trelaze.png',
    role: 'Campagne numérique',
    description:
      'Campagne numérique pour les élections municipales de 2026 à Trélazé (Maine-et-Loire) : stratégie et contenus pour les réseaux sociaux.',
    links: [{ label: 'Instagram @tae.battais', url: 'https://www.instagram.com/tae.battais/' }],
  },
  {
    slug: 'montagne',
    images: ['/thumbs/montagne.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/montagne.jpg',
    title: 'Montagne',
    year: 2024,
    category: 'portfolio',
    role: 'Réalisation vidéo',
    description:
      "Aftermovie de la soirée techno du 6 décembre 2024 au bar T'es Rock Coco, à Angers, organisée par Montagne avec les DJ LBRT et Follesinge. Réalisation vidéo : Mehdi Bouqsim, 6495prod.",
    embeds: [
      {
        url: 'https://www.youtube.com/embed/ClTIFQsDK0E',
        title: 'Aftermovie — DJ set techno LBRT / Follesinge / Montagne',
        uploadDate: '2024-12-25T09:00:17-08:00',
        duration: 'PT10M37S',
      },
      {
        url: 'https://www.youtube.com/embed/VPUC3qUQIDk',
        title: 'Fusion Urbaine — 1 min',
        uploadDate: '2026-10-20T00:57:12-07:00',
        duration: 'PT1M39S',
      },
    ],
    links: [
      { label: 'Short 1', url: 'https://youtube.com/shorts/GtUVWM0G2tQ' },
      { label: 'Short 2', url: 'https://youtube.com/shorts/XyfUc-uoME8' },
      { label: 'Short 3', url: 'https://youtube.com/shorts/56H9fv72hDU' },
      { label: 'Short 4', url: 'https://youtube.com/shorts/vTFl3cwtzew' },
    ],
  },
  {
    slug: 'routes-secondaires',
    images: ['/thumbs/routes-secondaires.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/routes-secondaires.jpg',
    title: 'Routes secondaires',
    year: 2026,
    category: 'portfolio',
    description:
      'Vidéo de la chaîne Routes Secondaires, publiée en août 2026, consacrée au travail et à la parole des salariés agricoles.',
    embeds: [
      {
        url: 'https://www.youtube.com/embed/oHWm7YZR90I',
        title: 'La PaduTeam méprise les salarié·e·s agricoles ??',
        uploadDate: '2026-08-18T09:08:39-07:00',
        duration: 'PT6M52S',
      },
    ],
    links: [{ label: 'YouTube', url: 'https://youtu.be/oHWm7YZR90I' }],
  },
  {
    slug: 'dirty-magic-willis',
    images: ['/thumbs/dirty-magic-willis.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/dirty-magic-willis.jpg',
    title: 'Dirty & Magic Willis',
    category: 'portfolio',
    embeds: [{ url: 'https://www.youtube.com/embed/Rhm9nWSco2A' }],
    links: [{ label: 'YouTube', url: 'https://youtu.be/Rhm9nWSco2A' }],
  },
  {
    slug: 'kapsule',
    images: ['/thumbs/kapsule.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/kapsule.jpg',
    title: 'Kapsule',
    year: 2026,
    category: 'portfolio',
    description:
      'Fusion Urbaine : deux montages courts, en 30 secondes et en 1 minute, publiés sur la chaîne YouTube 6495 PROD.',
    embeds: [
      {
        url: 'https://www.youtube.com/embed/QsGiPI39Uns',
        title: 'Fusion Urbaine — 30 s',
        uploadDate: '2026-10-20T00:56:10-07:00',
        duration: 'PT0M45S',
      },
      {
        url: 'https://www.youtube.com/embed/VPUC3qUQIDk',
        title: 'Fusion Urbaine — 1 min',
        uploadDate: '2026-10-20T00:57:12-07:00',
        duration: 'PT1M39S',
      },
    ],
    links: [{ label: 'YouTube', url: 'https://youtu.be/QsGiPI39Uns' }],
  },

  // ——— Podcasts & Radio ———
  {
    slug: 'barbecue-rugby',
    title: 'Barbecue Rugby — Barbecue Sport Club',
    category: 'son',
    description:
      "Talk rugby en mode barbecue, en direct sur YouTube, Twitch et Facebook puis en replay audio — j'y officie sous le pseudo Bilal Rugbyx.",
    links: [
      { label: 'Écouter le podcast', url: 'https://barbecuesportclub.lepodcast.fr/' },
    ],
  },
  {
    slug: 'la-gouline',
    images: ['/thumbs/la-gouline.webp'],
    imageSize: [960, 540],
    ogImage: '/thumbs/la-gouline.jpg',
    title: 'La Gouline',
    category: 'son',
    description:
      "Émission de débat et d'analyse d'Infoscope, diffusée en direct puis disponible en replay sur YouTube.",
    embeds: [
      {
        url: 'https://www.youtube.com/embed/videoseries?list=PLBVL-Vlotxge-jNyfcqMR-Gt-xqZT3io4',
        title: 'La Gouline — playlist YouTube',
      },
    ],
    links: [
      { label: 'Playlist YouTube', url: 'https://youtube.com/playlist?list=PLBVL-Vlotxge-jNyfcqMR-Gt-xqZT3io4' },
      INFOSCOPE,
    ],
  },
  {
    slug: 'la-soupe-angevine',
    title: 'La Soupe Angevine',
    category: 'son',
    description: 'Podcast diffusé sur Radio Campus Angers.',
    links: [
      {
        label: 'Radio Campus Angers',
        url: 'https://www.radiocampusangers.com/category/emission/la-redac/la-soupe-angevine/',
      },
      INFOSCOPE,
    ],
  },
]

export const worksByCategory = (category: Category) =>
  WORKS.filter((w) => w.category === category)

export const workBySlug = (slug: string) => WORKS.find((w) => w.slug === slug)
