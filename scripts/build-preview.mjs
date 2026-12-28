/**
 * Folds the exported site into one self-contained page, preview/index.html, for showing on a phone.
 * Each page becomes a view reached by its hash (#training). Run after `next build`.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { JSDOM } from 'jsdom'

const OUT = 'out'
const pages = readdirSync(OUT, { recursive: true }).map(String)
  .filter((f) => f.endsWith('index.html') && !f.startsWith('_') && !f.startsWith('404'))
  .map((f) => ({ file: join(OUT, f), path: `/${dirname(f) === '.' ? '' : dirname(f).replaceAll('\\', '/') + '/'}` }))
  .sort((a, b) => a.path.localeCompare(b.path))
const viewId = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replaceAll('/', '-'))
const known = new Map(pages.map((p) => [p.path, viewId(p.path)]))

const load = (f) => new JSDOM(readFileSync(f, 'utf8')).window.document
const home = load(join(OUT, 'index.html'))

const relink = (root) => {
  root.querySelectorAll('a[href^="/"]').forEach((a) => {
    const path = new URL(a.getAttribute('href'), 'https://x.test').pathname
    if (!known.has(path)) throw new Error(`Link to a page that does not exist: ${path}`)
    a.setAttribute('href', `#${known.get(path)}`)
  })
  return root
}

// CSS from the build, with the two fonts folded in as data.
let css = [...home.querySelectorAll('link[rel=stylesheet]')].map((l) => ({ href: l.getAttribute('href'), text: readFileSync(join(OUT, l.getAttribute('href')), 'utf8') }))
  .map(({ href, text }) => text.replace(/url\((["']?)([^)"']+\.woff2)\1\)/g, (_, __, u) => {
    const file = u.startsWith('/') ? join(OUT, u) : join(OUT, dirname(href), u)
    return `url(data:font/woff2;base64,${readFileSync(file).toString('base64')})`
  })).join('\n')
// Name the fonts on :root too, so the page does not depend on a class that a viewer might replace.
css += '\n:root{' + ['--f-body', '--f-head'].map((v) => `${v}:${css.match(new RegExp(`${v}:([^;}]+)`))[1]}`).join(';') + '}'
css += '\n[data-view]{display:none}[data-view].on{display:block}'

const views = pages.map((p) => {
  const doc = load(p.file)
  const main = relink(doc.querySelector('main'))
  main.querySelectorAll('script,template').forEach((s) => s.remove())
  return `<div data-view="${viewId(p.path)}" data-title="${doc.title.replaceAll('"', '&quot;')}"${p.path === '/' ? ' class="on"' : ''}>${main.innerHTML}</div>`
}).join('\n')

const header = relink(home.querySelector('header.top')).outerHTML
const footer = relink(home.querySelector('footer.foot')).outerHTML
const groups = [...load(join(OUT, 'parents/index.html')).querySelectorAll('tbody tr')].map((r) => [r.cells[0].textContent, ...r.cells[1].textContent.match(/\d+/g).map(Number)])

const hot = readFileSync(new URL('./hot-snippet.html', import.meta.url), 'utf8').trim()
const html = `<!DOCTYPE html>
<html lang="en-UG" class="${home.documentElement.className}">
<head>
<meta charset="utf-8">
<title>Kensington Academy website</title>
<meta name="claude:search" content="Clickable website design for Kensington Academy, a youth football academy in Kampala. Browse the home page, training groups by age, tournaments, news, gallery, a parents' page and a trial booking form. Orange and navy, with football shirts hanging from a goal. Also a school or sports club website mock-up.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${css}</style>
</head>
<body>
${header}
<main id="main">
${views}
</main>
${footer}
<script>
{
  const views = [...document.querySelectorAll('[data-view]')]
  const menu = document.querySelector('.menu')
  const show = (first) => {
    const want = location.hash.slice(1) || 'home'
    const view = views.find((v) => v.dataset.view === want) || views.find((v) => v.dataset.view === 'home')
    views.forEach((v) => v.classList.toggle('on', v === view))
    document.querySelectorAll('.top a, .foot a').forEach((a) => {
      if (a.getAttribute('href') === '#' + view.dataset.view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current')
    })
    menu.open = false
    if (first !== true) window.scrollTo(0, 0)
  }
  addEventListener('hashchange', show)
  document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => { menu.open = false }))
  show(true)

  const groups = ${JSON.stringify(groups)}
  const form = document.getElementById('trial-form')
  const box = form.querySelector('.result')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const f = new FormData(form), get = (k) => String(f.get(k) || '').trim(), age = Number(get('age'))
    const g = groups.find(([, from, to]) => age >= from && age <= to)
    box.querySelector('pre').textContent = ['Hello Kensington Academy, I would like to book a trial session.', 'Parent: ' + get('parent'), 'Phone: ' + get('phone'),
      'Child\\u2019s age: ' + age + (g ? ' (' + g[0] + ')' : ''), get('note') && 'Note: ' + get('note')].filter(Boolean).join('\\n')
    box.hidden = false
    form.dataset.done = '1'
  })
}
</script>
${hot}
</body>
</html>
`
mkdirSync('preview', { recursive: true })
writeFileSync('preview/index.html', html)
console.log(`preview/index.html: ${pages.length} views, ${(html.length / 1024).toFixed(0)} KB`)
