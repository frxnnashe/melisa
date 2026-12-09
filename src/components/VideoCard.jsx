import { useState } from 'react'

export default function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)
  const aspect = video.vertical ? 'aspect-[9/16]' : 'aspect-video'
  return (
    <figure className="min-w-0">
      <div className={`mx-auto overflow-hidden rounded-2xl bg-zinc-900 ${video.vertical ? 'max-w-xs' : ''}`}>
        {playing ? (
          <video className={`${aspect} w-full object-contain`} controls autoPlay playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
            <source src={video.src} type={video.type} />
            Tu navegador no puede reproducir este video. <a href={video.src}>Abrir video</a>
          </video>
        ) : (
          <button type="button" aria-label={`Reproducir ${video.title}`} onClick={() => setPlaying(true)} className={`focus-ring group relative block w-full ${aspect}`}>
            <img src={video.poster} alt="" className="absolute inset-0 h-full w-full object-cover" width={video.vertical ? 720 : 1280} height={video.vertical ? 1280 : 720} loading="lazy" decoding="async" />
            <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-zinc-950 text-white shadow-lg">
                <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7Z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 font-display text-xl leading-snug">{video.title}</figcaption>
      {video.href && <a href={video.href} target="_blank" rel="noreferrer" className="focus-ring mt-2 inline-block text-sm underline underline-offset-4">Conocer el proyecto</a>}
    </figure>
  )
}
