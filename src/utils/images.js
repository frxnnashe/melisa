export const responsiveImagePath = (src, width) =>
  `/responsive${src.slice(0, src.lastIndexOf('.'))}-${width}.webp`

export const responsiveImageSrcSet = (src, originalWidth) => {
  const width = metadata[src]?.width ?? originalWidth
  const candidates = [480, 960]
    .filter((size) => !width || size < width)
    .map((size) => `${responsiveImagePath(src, size)} ${size}w`)
  if (width) candidates.push(`${src} ${width}w`)
  return candidates.join(', ')
}
import metadata from '../data/generated-media.json'

export const imageDimensions = (src) => metadata[src]
