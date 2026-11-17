// Exécuté automatiquement après « vite build » (voir package.json).
// Il produit, dans dist/ :
//   - index.html      : la page française (adresse « / »)
//   - en/index.html   : la page anglaise (adresse « /en/ »)
//   - sitemap.xml
// Chaque page contient déjà le vrai texte du portfolio, le titre, la description, l'adresse canonique,
// les liens hreflang, l'aperçu de partage et les données structurées (JSON-LD) : Google lit tout sans exécuter le JavaScript.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { content } from '../src/data/content.js'

// ===== À MODIFIER si ton adresse change (nom de domaine personnel, par exemple) =====
const SITE_URL = (process.env.SITE_URL || 'https://jaures-ayida.pages.dev').replace(/\/$/, '')
const PERSON = {
  name: 'Jaurès Ayida',
  alternateName: 'AYIDA AYIDA Michel Jaurès',
  github: 'https://github.com/jauresayida',
  linkedin: 'https://www.linkedin.com/in/jaur%C3%A8s-ayida-33577835b',
  school: 'CEFOD Business School',
}
// =====================================================================================

const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const urlOf = (lang) => `${SITE_URL}${lang === 'en' ? '/en/' : '/'}`
const image = `${SITE_URL}/og-image.jpg`

function jsonLd(lang) {
  const t = content[lang]
  const skills = t.skills.groups.flatMap((g) => g.items.map((i) => i.name))
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: urlOf(lang),
      name: `${PERSON.name} — Portfolio`,
      inLanguage: lang,
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PERSON.name,
      alternateName: PERSON.alternateName,
      url: urlOf(lang),
      image,
      jobTitle: t.hero.roles[0],
      description: t.seo.description,
      address: { '@type': 'PostalAddress', addressLocality: 'N’Djamena', addressCountry: 'TD' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: PERSON.school },
      knowsLanguage: ['fr', 'en'],
      knowsAbout: skills,
      sameAs: [PERSON.github, PERSON.linkedin],
    },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

function headBlock(lang) {
  const s = content[lang].seo
  const other = lang === 'fr' ? 'en' : 'fr'
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<meta name="author" content="${esc(PERSON.name)}" />`,
    `<meta name="google-site-verification" content="2bIX-yRZlcunrxbp623j_V-LXTvyT2Aiyc1gY65ZINw" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${urlOf(lang)}" />`,
    `<link rel="alternate" hreflang="fr" href="${urlOf('fr')}" />`,
    `<link rel="alternate" hreflang="en" href="${urlOf('en')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${urlOf('fr')}" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(PERSON.name)}" />`,
    `<meta property="og:locale" content="${s.locale}" />`,
    `<meta property="og:locale:alternate" content="${content[other].seo.locale}" />`,
    `<meta property="og:url" content="${urlOf(lang)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(s.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(s.title)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${jsonLd(lang).replace(/</g, '\\u003c')}</script>`,
    // Mise en page minimale du texte affiché une fraction de seconde avant que React prenne le relais
    `<style>#seo-fallback{max-width:44rem;margin:0 auto;padding:2.5rem 1.25rem;font:16px/1.6 system-ui,sans-serif;color:#2b1d14}.dark #seo-fallback{color:#f2e8dc}#seo-fallback a{color:inherit}#seo-fallback h1,#seo-fallback h2,#seo-fallback h3{line-height:1.2}</style>`,
  ].join('\n    ')
}

// Texte réel du portfolio, placé dans la page : React le remplace dès que le site s'affiche.
function fallbackBody(lang) {
  const t = content[lang]
  const li = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`
  const out = []
  out.push(`<div id="seo-fallback">`)
  out.push(`<header><p>${esc(t.hero.location)}</p><h1>${esc(PERSON.name)}</h1>`)
  out.push(`<p>${t.hero.roles.map(esc).join(' · ')}</p><p>${esc(t.hero.tagline)}</p></header>`)
  out.push(`<nav aria-label="Menu"><ul>${Object.entries(t.nav).map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ul></nav>`)
  out.push(`<main>`)
  out.push(`<section id="about"><h2>${esc(t.about.title)}</h2>${t.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}`)
  out.push(li(t.about.facts.map(([k, v]) => `<strong>${esc(k)}</strong> : ${esc(v)}`)) + `</section>`)
  out.push(`<section id="skills"><h2>${esc(t.skills.title)}</h2><p>${esc(t.skills.intro)}</p>`)
  t.skills.groups.forEach((g) => out.push(`<h3>${esc(g.title)}</h3>${li(g.items.map((i) => esc(i.name)))}`))
  out.push(`</section>`)
  const f = t.projects.featured
  out.push(`<section id="projects"><h2>${esc(t.projects.title)}</h2><h3>${esc(f.name)}</h3><p>${esc(f.subtitle)}</p><p>${esc(f.context)}</p><p>${esc(f.role)}</p>`)
  if (f.highlights?.length) out.push(`<h4>${esc(f.highlightsTitle)}</h4>${li(f.highlights.map((h) => esc(h.trim())))}`)
  if (f.stack?.length) out.push(`<p>${f.stack.map(esc).join(', ')}</p>`)
  out.push(`<h3>${esc(t.projects.wipTitle)}</h3>${li(t.projects.wip.map((w) => `<strong>${esc(w.name)}</strong> : ${esc(w.text)}`))}</section>`)
  out.push(`<section id="journey"><h2>${esc(t.journey.title)}</h2>${li(t.journey.items.map((i) => `<strong>${esc(i.title)}</strong> (${esc(i.date)}) : ${esc(i.text)}`))}</section>`)
  out.push(`<section id="passions"><h2>${esc(t.passions.title)}</h2>${li(t.passions.items.map((i) => `<strong>${esc(i.title)}</strong> : ${esc(i.text)}`))}`)
  out.push(`<h3>${esc(t.passions.valuesTitle)}</h3>${li(t.passions.values.map((v) => `<strong>${esc(v.title)}</strong> : ${esc(v.text)}`))}`)
  out.push(`<blockquote>${esc(t.passions.quote)}</blockquote></section>`)
  out.push(`<section id="contact"><h2>${esc(t.contact.title)}</h2><p>${esc(t.contact.text)}</p>`)
  out.push(li([`<a href="${PERSON.github}">GitHub</a>`, `<a href="${PERSON.linkedin}">LinkedIn</a>`]) + `</section>`)
  out.push(`</main></div>`)
  return out.join('')
}

function page(template, lang) {
  let html = template
  html = html.replace(/<title>[\s\S]*?<\/title>/, headBlock(lang))
  html = html.replace('<html lang="fr">', `<html lang="${lang}">`)
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackBody(lang)}</div>`)
  return html
}

const template = await readFile('dist/index.html', 'utf8')
await writeFile('dist/index.html', page(template, 'fr'))
await mkdir('dist/en', { recursive: true })
await writeFile('dist/en/index.html', page(template, 'en'))

const today = new Date().toISOString().slice(0, 10)
const entry = (lang) => `  <url>
    <loc>${urlOf(lang)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="${urlOf('fr')}" />
    <xhtml:link rel="alternate" hreflang="en" href="${urlOf('en')}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf('fr')}" />
  </url>`
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entry('fr')}
${entry('en')}
</urlset>
`,
)
console.log(`SEO : pages FR et EN, sitemap.xml générés pour ${SITE_URL}`)
