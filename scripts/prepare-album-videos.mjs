import { spawnSync } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const [source, ffmpeg] = process.argv.slice(2)
const items = [
  { file: 'Yagra original max. calidad..mp4', id: 'yagra', title: 'Yagra', group: 'marcas' },
  { file: 'Paula & Jonatan - Drone.MOV', id: 'poli-jona-drone', title: 'Poli y Jona, una boda desde el aire', group: 'bodas' },
  { file: 'ACH NUEVA OFICINA 40S.mp4', id: 'ach-oficina', title: 'ACH Construcciones, nueva oficina', group: 'proyectos', href: 'https://achconstrucciones.com.ar/' },
  { file: 'ACH VIDEO.mp4', id: 'ach-proyecto', title: 'ACH Construcciones, proyecto audiovisual', group: 'proyectos', href: 'https://achconstrucciones.com.ar/' },
  { file: 'Video PALM 01.MOV', id: 'palm', title: 'PALM', group: 'marcas' },
  { file: 'VIDEO WEB PAISAJES .mp4', id: 'paisajes', title: 'Paisajes de la Patagonia', group: 'paisajes' },
  { file: 'WhatsApp Video 2025-07-04 at 18.56.18.mp4', id: 'clip-1', title: 'ACH Construcciones, nuevo lanzamiento', group: 'clips' },
  { file: 'WhatsApp Video 2026-05-22 at 18.47.14.mp4', id: 'clip-2', title: 'Yagra, nueva sucursal', group: 'clips' },
]
await mkdir('public/videos', { recursive: true })
const results = []
const run = (args) => {
  const result = spawnSync(ffmpeg, args, { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024, windowsHide: true })
  if (result.status !== 0) throw new Error(result.stderr)
  return result
}
for (const item of items) {
  const input = join(source, item.file)
  const probe = spawnSync(ffmpeg, ['-hide_banner', '-i', input], { encoding: 'utf8', windowsHide: true }).stderr
  const dimensions = probe.match(/Video:.*?(\d{3,5})x(\d{3,5})/)
  if (!dimensions) throw new Error(`No se puede leer ${item.file}`)
  const vertical = Number(dimensions[1]) < Number(dimensions[2])
  const output = `public/videos/${item.id}.mp4`
  run(['-hide_banner', '-loglevel', 'error', '-y', '-i', input, '-vf', `scale=${vertical ? '-2:1280' : '1280:-2'},fps=30`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '96k', output])
  run(['-v', 'error', '-i', output, '-f', 'null', 'NUL'])
  const frame = spawnSync(ffmpeg, ['-v', 'error', '-ss', '1', '-i', output, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], { maxBuffer: 20 * 1024 * 1024, windowsHide: true })
  if (frame.status !== 0) throw new Error(frame.stderr.toString())
  await sharp(frame.stdout).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 75 }).toFile(`public/videos/${item.id}-poster.webp`)
  results.push({ ...item, file: undefined, src: `/videos/${item.id}.mp4`, poster: `/videos/${item.id}-poster.webp`, vertical, type: 'video/mp4' })
  console.log(`Validado: ${item.id}`)
}
await writeFile('src/data/generated-videos.json', `${JSON.stringify(results, null, 2)}\n`)
