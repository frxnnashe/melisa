import { useEffect, useState } from 'react'
import { heroImages, instagramUrl } from '../data/siteContent'
import SiteNavigation from './SiteNavigation'
import { imageDimensions, responsiveImageSrcSet } from '../utils/images'

const mobileFraming = {
  '/hero/hero-2.webp': 'max-md:object-[20%_center]',
  '/hero/hero-6.webp': 'max-md:object-[31%_center] max-md:max-h-[165vw] max-md:[mask-image:linear-gradient(black_75%,transparent)]',
}

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % heroImages.length), 6000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const nextSource = heroImages[(index + 1) % heroImages.length]
    const nextImage = new Image()
    nextImage.sizes = '100vw'
    nextImage.srcset = responsiveImageSrcSet(nextSource)
    nextImage.src = nextSource
  }, [index])

  return (
    <header id="inicio" className="relative min-h-[100dvh] bg-zinc-950 text-white">
      <img
        key={heroImages[index]}
        src={heroImages[index]}
        srcSet={responsiveImageSrcSet(heroImages[index])}
        sizes="100vw"
        alt=""
        width={imageDimensions(heroImages[index])?.width ?? 2200}
        height={imageDimensions(heroImages[index])?.height ?? 1467}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        className={`animate-hero-fade absolute inset-0 h-full w-full object-cover ${mobileFraming[heroImages[index]] ?? ''}`}
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />
      <SiteNavigation />
      <div className="relative z-20 mx-auto flex min-h-[calc(100dvh-5rem)] max-w-7xl flex-col justify-end px-5 pb-10 max-[510px]:pb-20 md:px-8 md:pb-14">
        <div className="max-w-3xl">
          <h2 className="font-display text-5xl font-normal leading-tight tracking-tight md:text-7xl">Historias auténticas</h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white md:text-lg">
            Narrando historias con luz, mi trabajo es crear retratos que capturan emociones y recuerdos. Con base en la Patagonia, viajo a donde el amor y el arte me lleven para documentar tu historia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-display text-lg text-zinc-950">Ver portfolio</a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 bg-zinc-950/70 px-6 font-display text-lg">
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" /></svg>
              Instagram
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
