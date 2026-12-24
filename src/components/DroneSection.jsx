import videos from '../data/generated-videos.json'
import VideoCard from './VideoCard'

const byId = Object.fromEntries(videos.map((video) => [video.id, video]))

export default function DroneSection() {
  return (
    <section id="drone" className="bg-stone-100 px-5 py-24 text-zinc-950 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Perspectiva Aérea</h2>
            <p className="mt-3 font-display text-xl text-amber-900">Video &amp; Dron Cinematográfico</p>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-700">
            Servicio de dron cinematográfico. Elevamos la narrativa visual de tu historia con tomas espectaculares desde el cielo de la Patagonia.
          </p>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          <VideoCard video={byId['poli-jona-drone']} />
          <VideoCard video={byId.paisajes} />
        </div>
        <section className="mt-14" aria-labelledby="ach-heading">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h3 id="ach-heading" className="font-display text-3xl">ACH Construcciones</h3>
            <a href={byId['ach-proyecto'].href} target="_blank" rel="noreferrer" className="focus-ring font-display text-lg underline underline-offset-4">Conocer el proyecto</a>
          </div>
          <div className="grid items-start gap-6 md:grid-cols-[1.58fr_1fr]">
            <VideoCard video={byId['ach-proyecto']} caption="Proyecto audiovisual" />
            <div className="grid grid-cols-2 gap-4">
              <VideoCard video={byId['ach-oficina']} caption="Nueva oficina" />
              <VideoCard video={byId['clip-1']} caption="Nuevo lanzamiento" />
            </div>
          </div>
        </section>
        <div className="mt-14 grid items-start gap-6 md:grid-cols-[1.36fr_1fr]">
          <div className="grid grid-cols-[2fr_1fr] items-start gap-4 sm:grid-cols-[3fr_1fr]">
            <VideoCard video={byId.yagra} />
            <VideoCard video={byId['clip-2']} caption="Nueva sucursal" />
          </div>
          <VideoCard video={byId.palm} />
        </div>
      </div>
    </section>
  )
}
