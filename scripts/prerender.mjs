// Puts the real page text into the built HTML files.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const demos = 'src/features/demos'
const pages = {
  '/': [],
  '/services': ['src/features/services/ServicesPage.tsx'],
  '/work': ['src/features/work/WorkPage.tsx'],
  '/work/bd-collection': ['src/features/work/BDCollectionCaseStudy.tsx'],
  '/about': ['src/features/about/AboutPage.tsx'],
  '/contact': ['src/features/contact/ContactPage.tsx'],
  '/start-project': ['src/features/project/ProjectConfigurator.tsx'],
  '/privacy-policy': ['src/features/legal/PrivacyPolicyPage.tsx'],
  '/demo': [`${demos}/shared/index.ts`],
  '/demo/web': [`${demos}/shared/index.ts`, `${demos}/web/index.ts`],
  '/demo/shop': [`${demos}/shared/index.ts`, `${demos}/shop/index.ts`],
  '/demo/app': [`${demos}/shared/index.ts`, `${demos}/app/index.ts`],
  '/demo/automation': [`${demos}/shared/index.ts`, `${demos}/automation/index.ts`],
}

const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'))

/** Stylesheets a page needs, so it is styled before any script runs. */
function cssFor(key, seen = new Set()) {
  if (seen.has(key)) return []
  seen.add(key)
  const chunk = manifest[key]
  if (!chunk) throw new Error(`Not in build manifest: ${key}`)
  return [...(chunk.imports ?? []).flatMap((k) => cssFor(k, seen)), ...(chunk.css ?? [])]
}

for (const [url, modules] of Object.entries(pages)) {
  const file = `dist/${url === '/' ? 'index' : url.slice(1)}.html`
  let html = readFileSync(file, 'utf8')
  const links = [...new Set(modules.flatMap((m) => cssFor(m)))]
    .filter((css) => !html.includes(css))
    .map((css) => `    <link rel="stylesheet" crossorigin href="/${css}">\n`)
    .join('')
  const body = await render(url)
  html = html
    .replace('</head>', () => `${links}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  writeFileSync(file, html)
  console.log('pre-rendered', url)
}

rmSync('dist-ssr', { recursive: true, force: true })
rmSync('dist/.vite', { recursive: true, force: true })
