import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, renderHead, seoFor, ALL_ROUTES, SITE_URL } from '../dist-ssr/entry-server.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const fail = (msg) => {
  console.error(`prerender: ${msg}`)
  process.exit(1)
}

const seenTitles = new Map()
const seenDescriptions = new Map()

const writePage = (route, file) => {
  const seo = seoFor(route)
  const html = render(route)
  const out = template.replace('<!--app-head-->', () => renderHead(seo)).replace('<!--app-html-->', () => html)
  if (out.includes('<!--app-')) fail(`placeholder left in output for ${route}`)
  if (route !== '/404' && !seo.noindex && html.includes('Page introuvable'))
    fail(`route ${route} renders "Page introuvable"`)
  if (!seo.noindex) {
    if (seenTitles.has(seo.title)) fail(`duplicate title: "${seo.title}" on ${route} and ${seenTitles.get(seo.title)}`)
    if (seenDescriptions.has(seo.description)) fail(`duplicate description on ${route} and ${seenDescriptions.get(seo.description)}`)
    seenTitles.set(seo.title, route)
    seenDescriptions.set(seo.description, route)
  }
  writeFileSync(file, out)
  console.log(`${route}  title=${seo.title.length}  desc=${seo.description.length}`)
}

for (const route of ALL_ROUTES) {
  const file = route === '/' ? join(dist, 'index.html') : join(dist, route, 'index.html')
  if (route !== '/') mkdirSync(join(dist, route), { recursive: true })
  writePage(route, file)
}

writePage('/404', join(dist, '404.html'))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_ROUTES.filter((r) => !seoFor(r).noindex)
  .map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc></url>`)
  .join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(
  join(dist, 'robots.txt'),
  'User-agent: *\nAllow: /\n\nSitemap: https://6495prod.com/sitemap.xml\n',
)
console.log(`prerender: ${ALL_ROUTES.length} routes + 404.html + sitemap.xml + robots.txt`)
