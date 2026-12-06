import { useState } from 'react'

const youtubeId = (url: string) =>
  url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/)?.[1]

/** Embed responsive 16:9 : façade cliquable pour YouTube, iframe lazy sinon. */
export default function Embed({ url, title }: { url: string; title?: string }) {
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(url)

  if (id && !playing) {
    return (
      <button
        type="button"
        aria-label={`Lire la vidéo : ${title ?? 'Media'}`}
        onClick={() => setPlaying(true)}
        className="relative block w-full aspect-video rounded-lg overflow-hidden bg-black/40 group"
      >
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          width={480}
          height={360}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-white/90 group-hover:text-accent transition-colors" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>
    )
  }

  const src = id
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
    : url.replace('www.youtube.com', 'www.youtube-nocookie.com')

  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black/40">
      <iframe
        src={src}
        title={title ?? 'Media'}
        loading="lazy"
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
