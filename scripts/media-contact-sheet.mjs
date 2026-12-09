import { readdir, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const [source, output] = process.argv.slice(2)
const files = (await readdir(source)).filter((name) => /\.(jpe?g|png|webp)$/i.test(name)).sort()
await mkdir(output, { recursive: true })
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

for (let start = 0; start < files.length; start += 24) {
  const group = files.slice(start, start + 24)
  const tiles = await Promise.all(group.map(async (name, index) => {
    const thumb = await sharp(join(source, name)).rotate().resize(280, 180, { fit: 'inside' }).toBuffer()
    const label = Buffer.from(`<svg width="300" height="42"><rect width="300" height="42" fill="white"/><text x="8" y="16" font-size="11" fill="black">${start + index + 1}. ${escape(name.slice(0, 40))}</text></svg>`)
    const tile = await sharp({ create: { width: 300, height: 230, channels: 3, background: '#eee' } })
      .composite([{ input: thumb, left: 10, top: 0 }, { input: label, left: 0, top: 188 }]).png().toBuffer()
    return { input: tile, left: (index % 4) * 300, top: Math.floor(index / 4) * 230 }
  }))
  await sharp({ create: { width: 1200, height: Math.ceil(group.length / 4) * 230, channels: 3, background: '#eee' } })
    .composite(tiles).png().toFile(join(output, `sheet-${Math.floor(start / 24) + 1}.png`))
}
console.log(`${files.length} imágenes, ${Math.ceil(files.length / 24)} planchas`)
