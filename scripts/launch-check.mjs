/** Lists every stand-in still on the site. Fails until the academy has replaced them all. Run after `next build`. */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

const left = []
for (const f of readdirSync('out', { recursive: true }).map(String).filter((x) => x.endsWith('index.html') && !x.startsWith('_'))) {
  const doc = new JSDOM(readFileSync(join('out', f), 'utf8')).window.document
  doc.querySelectorAll('main .sample').forEach((s) => {
    const near = s.closest('details')?.querySelector('summary') ?? s.closest('dd')?.previousElementSibling ?? s.closest('article,section,.gcard')?.querySelector('h1,h2,h3,strong')
    left.push(`${f.replace(/\/?index.html$/, '') || 'home'}: ${near?.textContent ?? ''} (${s.textContent})`)
  })
}
console.log([...new Set(left)].join('\n'))
console.log(`\n${left.length} stand-ins left`)
process.exit(left.length ? 1 : 0)
