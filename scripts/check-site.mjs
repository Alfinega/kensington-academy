/** Checks the exported pages: links, headings, ids, labels, contrast and outside requests. Run after `next build`. */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

const bad = []
const preview = /preview: true/.test(readFileSync('lib/content.ts', 'utf8'))
const files = readdirSync('out', { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !f.startsWith('_not'))
let links = 0
for (const f of files) {
  const doc = new JSDOM(readFileSync(join('out', f), 'utf8')).window.document
  const say = (m) => bad.push(`${f}: ${m}`)
  if (preview && !/noindex/.test(doc.querySelector('meta[name=robots]')?.content ?? '')) say('search engines are not kept out')
  if (doc.querySelectorAll('h1').length !== 1) say('needs exactly one h1')
  if (!doc.title) say('no title')
  if (!doc.documentElement.lang) say('no language')
  const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id)
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => say(`id used twice: ${x}`))
  doc.querySelectorAll('a').forEach((a) => {
    const h = a.getAttribute('href'); links++
    if (!h) say('link with no address')
    else if (h.startsWith('/') && !existsSync(join('out', h, 'index.html'))) say(`broken link ${h}`)
    if (!a.textContent.trim() && a.getAttribute('aria-hidden') !== 'true') say(`link with no words ${h}`)
  })
  doc.querySelectorAll('input,select,textarea').forEach((i) => { if (!i.closest('label') && !doc.querySelector(`label[for="${i.id}"]`)) say(`field with no label ${i.id}`) })
  doc.querySelectorAll('svg').forEach((s) => { if (s.getAttribute('aria-hidden') !== 'true' && !s.getAttribute('aria-label') && !s.closest('[aria-hidden=true],[role=img]')) say('drawing with no description') })
  doc.querySelectorAll('[src],link[href]').forEach((e) => { const u = e.getAttribute('src') ?? e.getAttribute('href'); if (/^https?:/.test(u)) say(`loads from outside: ${u}`) })
  if (/[\u2013\u2014]/.test(doc.body.textContent)) say('contains a dash')
  if (/lorem|UGX|\bshs?\b/i.test([...doc.querySelectorAll('main')].map((m) => m.textContent).join())) say('filler or a price')
}
const lum = (h) => { const [r, g, b] = h.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)); return .2126 * r + .7152 * g + .0722 * b }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
for (const [what, a, b] of [['navy on orange', '141d44', 'f2640c'], ['white on navy', 'ffffff', '141d44'], ['navy on sky', '141d44', 'a9dbf1'], ['navy on sun', '141d44', 'ffd36b'], ['soft on white', '46507a', 'ffffff'], ['soft on panel', '46507a', 'eef2f9'], ['soft on sun', '46507a', 'ffd36b'], ['white on notice green', 'ffffff', '1f7a3d']]) {
  const r = ratio(a, b); console.log(`contrast ${what}: ${r.toFixed(2)}`); if (r < 4.5) bad.push(`contrast too low: ${what}`)
}
console.log(`${files.length} pages, ${links} links checked`)
if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
console.log('All checks passed')
