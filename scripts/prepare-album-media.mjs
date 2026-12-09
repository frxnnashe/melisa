import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import sharp from 'sharp'

const [source, manifestPath] = process.argv.slice(2)
const items = JSON.parse(await readFile(manifestPath, 'utf8'))
const metadataPath = 'src/data/generated-media.json'
let metadata = {}
try { metadata = JSON.parse(await readFile(metadataPath, 'utf8')) } catch { /* first import */ }
const files = await readdir(source)

for (const item of items) {
  const file = files.find((name) => name === item.source)
  if (!file) throw new Error(`No se encuentra ${item.source}`)
  const input = join(source, file)
  const output = `public${item.target}`
  await mkdir(dirname(output), { recursive: true })
  const result = await sharp(input).rotate().resize({ width: item.width ?? 1800, withoutEnlargement: true })
    .webp({ quality: item.quality ?? 80, effort: 5 }).toFile(output)
  metadata[item.target] = { width: result.width, height: result.height, collage: item.collage ?? false }
  if (item.variants !== false) {
    for (const width of [480, 960]) {
      if (width >= result.width) continue
      const variant = `public/responsive${item.target.slice(0, -5)}-${width}.webp`
      await mkdir(dirname(variant), { recursive: true })
      await sharp(input).rotate().resize({ width }).webp({ quality: width === 480 ? 72 : 76, effort: 4 }).toFile(variant)
    }
  }
  console.log(`${item.target}: ${result.width}x${result.height}, ${Math.round(result.size / 1024)} KB`)
}
await writeFile(metadataPath, `${JSON.stringify(metadata, null, 2)}\n`)
