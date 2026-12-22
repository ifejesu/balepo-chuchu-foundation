/**
 * Turns the originals in /photos-src into responsive AVIF and WebP files in /public/photos and
 * records their dimensions in src/data/photo-manifest.json.
 *
 * Photographs that have not changed since the last run are skipped. Add --all to redo every one.
 *
 * All photographs share one light grade (slightly softer colour, a touch of warmth) so that
 * pictures from different photographers sit together as one body of work.
 */
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [480, 800, 1200, 1600, 2400]
const GRADE = [
  [0.95, 0.04, 0.02],
  [0.03, 0.94, 0.02],
  [0.02, 0.05, 0.87],
]
/** Extra calming for pictures whose colour is stronger than the rest. 1 leaves colour alone. */
const SATURATION = { hero: 0.8, pillarAwareness: 0.82, projectThreads: 0.86, projectWeight: 0.8, involvedHero: 0.86, interlude: 0.9 }

const out = 'public/photos'
await mkdir(out, { recursive: true })

const manifest = {}
const previous = process.argv.includes('--all') ? {} : JSON.parse(await readFile('src/data/photo-manifest.json', 'utf8').catch(() => '{}'))
const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0)
const files = (await readdir('photos-src')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
for (const file of files) manifest[path.parse(file).name] = null // keeps the file in a stable order
await Promise.all(files.map(async (file) => {
  const id = path.parse(file).name
  const last = previous[id] && `${out}/${id}-${previous[id].widths.at(-1)}.webp`
  if (last && (await modified(last)) > (await modified(`photos-src/${file}`))) {
    manifest[id] = previous[id]
    return
  }
  const source = sharp(await sharp(`photos-src/${file}`).rotate().modulate({ saturation: SATURATION[id] ?? 1 }).png({ compressionLevel: 1 }).toBuffer())
  const { width, height } = await source.metadata()
  const widths = WIDTHS.filter((w) => w < width)
  if (width <= WIDTHS.at(-1)) widths.push(width)
  for (const w of widths) {
    const frame = source.clone().resize(w).recomb(GRADE)
    await frame.clone().avif({ quality: 52, effort: 2 }).toFile(`${out}/${id}-${w}.avif`)
    await frame.clone().webp({ quality: 74 }).toFile(`${out}/${id}-${w}.webp`)
  }
  const { data } = await source.clone().resize(1, 1).recomb(GRADE).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const tone = '#' + [...data].map((v) => v.toString(16).padStart(2, '0')).join('')
  manifest[id] = { width, height, widths, tone }
  console.log(id, `${width}x${height}`, widths.join(' '))
}))
await writeFile('src/data/photo-manifest.json', JSON.stringify(manifest, null, 2) + '\n')
