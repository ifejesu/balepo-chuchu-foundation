/**
 * Last step of the build. Writes each route as a complete HTML file, so that refreshes work on any
 * static host, search engines and social previews see real content, and pages paint without waiting
 * for JavaScript. Also writes robots.txt and, when the site address is known, sitemap.xml.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, metaFor, pages, site, founder } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href)

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.URL || ''
const origin = host && (/^https?:/.test(host) ? host : `https://${host}`).replace(/\/+$/, '')
const template = await readFile('dist/index.html', 'utf8')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
await rm('dist/.vite', { recursive: true })

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const fonts = Object.values(manifest)
  .map((entry) => entry.file)
  .filter((file) => /(fraunces-latin-opsz-(normal|italic)|manrope-latin-wght-normal).*woff2$/.test(file))
if (fonts.length !== 3) console.warn('! Expected 3 fonts to preload, found', fonts.length)

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: site.name,
  description: site.description,
  founder: { '@type': 'Person', name: founder.nameLines.join(' '), alternateName: founder.knownAs },
  address: { '@type': 'PostalAddress', addressCountry: site.countryCode },
  ...(origin && { url: origin }),
  ...(site.contact.email && { email: site.contact.email }),
  ...(site.contact.phone && { telephone: site.contact.phone }),
  ...(site.contact.socials.length && { sameAs: site.contact.socials.map((s) => s.url) }),
}

function head(route) {
  const { title, description, noindex } = metaFor(route)
  const url = origin + (route === '/' ? '/' : route)
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    ...fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`),
    ...(noindex
      ? ['<meta name="robots" content="noindex" />']
      : [
          origin && `<link rel="canonical" href="${url}" />`,
          origin && `<meta property="og:url" content="${url}" />`,
          '<meta property="og:type" content="website" />',
          '<meta property="og:locale" content="en_GB" />',
          `<meta property="og:site_name" content="${escape(site.name)}" />`,
          `<meta property="og:title" content="${escape(title)}" />`,
          `<meta property="og:description" content="${escape(description)}" />`,
          `<meta property="og:image" content="${origin}/social.jpg" />`,
          '<meta property="og:image:width" content="1200" />',
          '<meta property="og:image:height" content="630" />',
          `<meta property="og:image:alt" content="${escape(site.name)}: Every mind matters. Every story deserves to be heard." />`,
          '<meta name="twitter:card" content="summary_large_image" />',
          route === '/' && `<script type="application/ld+json">${JSON.stringify(organisation).replace(/</g, '\\u003c')}</script>`,
        ]),
  ].filter(Boolean).join('\n    ')
}

const write = async (file, route) => {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, template.replace('<!--head-->', () => head(route)).replace('<!--app-->', () => render(route)))
}
for (const route of Object.keys(pages)) await write(route === '/' ? 'dist/index.html' : `dist${route}.html`, route)
await write('dist/404.html', '/404')

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`)
if (origin) {
  const urls = Object.keys(pages).map((r) => `  <url><loc>${origin}${r}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
} else console.warn('! SITE_URL is not set, so canonical links, the sitemap and absolute social images were left out.')
await rm('.ssr', { recursive: true })
console.log(`Wrote ${Object.keys(pages).length} pages and 404.html`)
