import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { DEFAULT_OG_IMAGE, SITE_URL, notFoundMeta, pages, type PageMeta } from './src/seo/site.ts'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function withMeta(html: string, meta: PageMeta): string {
  const url = SITE_URL + meta.path
  const title = escapeHtml(meta.title)
  const desc = escapeHtml(meta.description)
  const swap = (re: RegExp, value: string) => html = html.replace(re, `$1${value}$2`)

  swap(/(<title>)[^<]*(<\/title>)/, title)
  swap(/(<meta name="description" content=")[^"]*(")/, desc)
  swap(/(<meta name="robots" content=")[^"]*(")/, meta.index === false ? 'noindex' : 'index, follow')
  swap(/(<meta property="og:title" content=")[^"]*(")/, title)
  swap(/(<meta property="og:description" content=")[^"]*(")/, desc)
  swap(/(<meta name="twitter:title" content=")[^"]*(")/, title)
  swap(/(<meta name="twitter:description" content=")[^"]*(")/, desc)
  swap(/(<meta property="og:image" content=")[^"]*(")/, SITE_URL + DEFAULT_OG_IMAGE)
  swap(/(<meta name="twitter:image" content=")[^"]*(")/, SITE_URL + DEFAULT_OG_IMAGE)
  if (meta.index === false) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '')
  } else {
    swap(/(<link rel="canonical" href=")[^"]*(")/, url)
    swap(/(<meta property="og:url" content=")[^"]*(")/, url)
  }
  return html
}

// Business details for search engines (homepage only).
const businessJsonLd = `    <script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Archived Digital Solutions',
  alternateName: 'ARCHIVED',
  url: SITE_URL,
  email: 'archived.digital@gmail.com',
  telephone: '+8801619375433',
  sameAs: [
    'https://www.facebook.com/profile.php?id=61597328348942',
    'https://www.instagram.com/archived.digital.solutions/',
    'https://x.com/archiveddigital',
    'https://www.linkedin.com/company/144256644/',
  ],
})}</script>`

/**
 * Writes one HTML file per page (services.html, work/bd-collection.html …) with its own
 * title, description and social tags, plus 404.html, sitemap.xml and robots.txt.
 * Vercel serves them via cleanUrls, so links shared on WhatsApp/LinkedIn show the right preview
 * and unknown URLs return a real 404.
 */
function staticPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'archived-static-pages',
    apply: (_config, env) => env.command === 'build' && !env.isSsrBuild,
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const write = (file: string, content: string) => {
        const full = resolve(outDir, file)
        mkdirSync(dirname(full), { recursive: true })
        writeFileSync(full, content)
      }

      for (const page of pages) {
        const html = withMeta(template, page)
        write(
          page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`,
          page.path === '/' ? html.replace('</head>', () => `${businessJsonLd}\n  </head>`) : html,
        )
      }
      write('404.html', withMeta(template, notFoundMeta))

      const today = new Date().toISOString().slice(0, 10)
      const urls = pages
        .filter((p) => p.index !== false)
        .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')
      write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPages()],
  build: { manifest: true },
})
