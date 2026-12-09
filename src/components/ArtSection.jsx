import { useState } from 'react'
import Lightbox from './Lightbox'
import PhotoGallery from './PhotoGallery'

const groups = [
  { title: 'Doorways', description: 'Series fotográficas de Melisa Santa Cruz.', images: Array.from({ length: 4 }, (_, index) => `/actualizacion/arte-eventos/arte-${index + 1}.webp`) },
  { title: 'Exposiciones', description: 'Presentaciones y muestras fotográficas.', images: Array.from({ length: 2 }, (_, index) => `/actualizacion/arte-eventos/exposiciones-${index + 1}.webp`) },
  { title: 'Paisajes', description: 'Una mirada sobre el entorno natural.', images: Array.from({ length: 2 }, (_, index) => `/actualizacion/arte-eventos/paisajes-${index + 1}.webp`) },
]

export default function ArtSection() {
  const [lightbox, setLightbox] = useState(null)
  return (
    <section id="arte" className="bg-zinc-950 px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Arte y exposiciones</h2>
        <div className="mt-14 space-y-16">
          {groups.map((group) => (
            <article key={group.title}>
              <h3 className="font-display text-3xl">{group.title}</h3>
              <p className="mb-7 mt-3 font-display text-lg leading-7 text-zinc-300">{group.description}</p>
              <PhotoGallery images={group.images} alt={group.title} variant="art" onOpen={(images, index) => setLightbox({ images, index })} />
            </article>
          ))}
        </div>
      </div>
      {lightbox && <Lightbox images={lightbox.images} initialIndex={lightbox.index} onClose={() => setLightbox(null)} />}
    </section>
  )
}
