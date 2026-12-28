import { imageDimensions, responsiveImageSrcSet } from '../utils/images'

export default function PhotoGallery({ images, alt, variant = 'standard', onOpen }) {
  const items = images.map((src, index) => ({ src, caption: alt, alt: `${alt}, fotografía ${index + 1}` }))
  const columns = variant === 'dense' ? 'grid-cols-2 md:grid-cols-4' : variant === 'wide' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
  const masonry = variant === 'art' || images.some((src) => imageDimensions(src)?.collage)
  const masonryColumns = variant === 'dense' ? 'columns-2 md:columns-4' : variant === 'standard' ? 'columns-1 md:columns-3' : 'columns-1 md:columns-2'

  const sizes = (index) => {
    if (variant === 'art') return '(min-width: 1280px) 570px, (min-width: 768px) 50vw, 100vw'
    if (variant === 'wide' && index === 0) return '(min-width: 1280px) 1216px, (min-width: 768px) calc(100vw - 4rem), 100vw'
    if (variant === 'wide') return '(min-width: 1280px) 600px, (min-width: 768px) calc(50vw - 2rem), 100vw'
    if (variant === 'dense') return '(min-width: 1280px) 296px, (min-width: 768px) 25vw, 50vw'
    return '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw'
  }

  return (
    <div className={masonry ? `gap-3 ${masonryColumns}` : `grid items-start gap-3 ${columns}`}>
      {items.map((image, index) => {
        const dimensions = imageDimensions(image.src)
        const natural = masonry
        return (
          <button
            key={image.src}
            type="button"
            aria-label={`Ampliar ${image.alt}`}
            onClick={() => onOpen(items, index)}
            className={`focus-ring group overflow-hidden bg-zinc-900 text-left ${!masonry && variant === 'wide' && index === 0 ? 'md:col-span-2' : ''} ${masonry ? 'mb-3 block w-full break-inside-avoid' : ''}`}
          >
            <img
              src={image.src}
              srcSet={responsiveImageSrcSet(image.src, variant === 'wide' && index === 0 ? 1620 : undefined)}
              sizes={sizes(index)}
              alt={image.alt}
              width={dimensions?.width ?? 1200}
              height={dimensions?.height ?? 800}
              loading="lazy"
              decoding="async"
              className={`${natural ? 'h-auto object-contain' : 'aspect-[4/3] object-cover'} w-full transition-transform duration-500 group-hover:scale-[1.03]`}
            />
          </button>
        )
      })}
    </div>
  )
}
