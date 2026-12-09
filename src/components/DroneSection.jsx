import videos from '../data/generated-videos.json'
import VideoCard from './VideoCard'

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
        <div className="mt-12 grid items-start gap-x-7 gap-y-12 md:grid-cols-2">
          {videos.filter((video) => video.group !== 'clips').map((video) => <VideoCard key={video.id} video={video} />)}
          <div className="col-span-full mx-auto grid w-full max-w-2xl grid-cols-2 items-start gap-4 sm:gap-7">
            {videos.filter((video) => video.group === 'clips').map((video) => <VideoCard key={video.id} video={video} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
