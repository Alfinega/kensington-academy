/** Drives preview/index.html in jsdom: every link opens its view, and the trial form writes its message. */
import { readFileSync } from 'node:fs'
import { JSDOM, VirtualConsole } from 'jsdom'
const errors = []
const vc = new VirtualConsole(); vc.on('jsdomError', (e) => { if (!/Not implemented/.test(e.message)) errors.push(e.message) })
const { window } = new JSDOM(readFileSync('preview/index.html', 'utf8'), { runScripts: 'dangerously', url: 'https://preview.test/', virtualConsole: vc })
const d = window.document, tick = () => new Promise((r) => setTimeout(r, 20))
const on = () => [...d.querySelectorAll('[data-view].on')].map((v) => v.dataset.view).join()
if (on() !== 'home') errors.push(`starts on ${on()}`)
const targets = new Set([...d.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)))
for (const t of targets) { window.location.hash = t; await tick(); if (on() !== t) errors.push(`#${t} showed ${on()}`) }
window.location.hash = 'nothing-here'; await tick(); if (on() !== 'home') errors.push('unknown address does not fall back to home')
const f = d.getElementById('trial-form')
const set = (id, v) => { d.getElementById(id).value = v }
set('parent', 'Test Parent'); set('phone', '0700 000 000'); set('age', '7'); set('note', 'Left footed')
if (!f.checkValidity()) errors.push('a good form is refused')
f.dispatchEvent(new window.Event('submit', { cancelable: true, bubbles: true }))
const msg = f.querySelector('pre').textContent
console.log(msg)
if (!msg.includes('7 (Under 9)') || f.querySelector('.result').hidden) errors.push('message is wrong or hidden')
set('phone', 'abc'); if (f.checkValidity()) errors.push('a bad phone number is accepted')
const ids = [...d.querySelectorAll('[id]')].map((e) => e.id); ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => errors.push(`id used twice: ${x}`))
for (let a = 3; a <= 17; a++) { const r = d.getElementById(`age-${a}`); const g = d.querySelector(`.finder .gcard.g${r.className.slice(1)} h3`).textContent; if (Number(g.match(/\d+/)[0]) <= a) errors.push(`age ${a} lands in ${g}`) }
console.log(`${targets.size} views opened`)
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('Preview checks passed')
