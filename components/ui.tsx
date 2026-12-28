import Link from 'next/link'
import { site, nav, type Group, groups, groupsAreSample, joinIsSample } from '@/lib/content'
import { Badge, Ball } from './art'
import { NavLinks } from './NavLinks'

const more = [...nav, { href: '/safety/', label: 'Child safety' }]

/** Tags a stand-in. A live build (`site.preview` false) stops if one is still on a page, so none can slip out. */
export function Sample({ children = 'Sample' }: { children?: React.ReactNode }) {
  if (!site.preview) throw new Error(`A stand-in is still on the site: ${String(children)}. Replace it in lib/content.ts or the page before going live.`)
  return <span className="sample">{children}</span>
}

export function Header() {
  return (
    <header className="top">
      {site.preview && <p className="strip">Design preview by Alffy, not yet the academy’s official site. Anything tagged <Sample /> is a stand-in.</p>}
      <div className="wrap bar">
        <Link href="/" className="brand"><Badge /><span><strong>{site.name}</strong><small>{site.kind}, Kampala</small></span></Link>
        <nav className="wide" aria-label="Main"><NavLinks links={nav} /></nav>
        <Link href="/join/" className="btn">Book a trial</Link>
        <details className="menu">
          <summary>Menu</summary>
          <nav aria-label="Main, small screens"><NavLinks links={more} /></nav>
        </details>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="hoops" aria-hidden="true" />
      <div className="wrap footgrid">
        <div>
          <p className="big">{site.line}</p>
          <p>Football for boys and girls aged 3 to 17.<br />{site.area}, Uganda</p>
        </div>
        <nav aria-label="Footer"><NavLinks links={more} /></nav>
        <div>
          <Link href="/join/" className="btn">Book a trial</Link>
          <ul className="plain">{site.socials.map((s) => <li key={s.name}><a href={s.href}>Follow us on {s.name}</a></li>)}</ul>
        </div>
      </div>
      <p className="wrap small">© 2026 {site.name}. Website design by <a href="https://alfinega.com">Alffy</a>.</p>
    </footer>
  )
}

export function PageHead({ title, children, tone = 'sky' }: { title: string; children: React.ReactNode; tone?: 'sky' | 'orange' | 'navy' | 'sun' }) {
  return <section className={`phead ${tone}`}><div className="wrap"><h1>{title}</h1><p className="lead">{children}</p></div><Ball className="headball" /></section>
}

export function JoinBand() {
  return (
    <section className="band orange join">
      <div className="wrap split">
        <h2>Bring your child to a trial session</h2>
        <div><p>They train with their own age group while you watch from the side.</p><Link href="/join/" className="btn navy">Book a trial</Link>{joinIsSample && <p><Sample>Sample offer, for the academy to confirm</Sample></p>}</div>
      </div>
    </section>
  )
}

const ages = Array.from({ length: 15 }, (_, i) => i + 3)

/** Works with no JavaScript: the chosen age shows its group through CSS alone. */
export function AgeFinder() {
  return (
    <form className="finder" aria-label="Find a group by age">
      <fieldset>
        <legend>How old is your child?</legend>
        <div className="ages">
          {ages.map((a) => {
            const g = groups.findIndex((x) => a >= x.from && a <= x.to)
            return <label key={a}><input type="radio" name="age" id={`age-${a}`} value={a} className={`r${g}`} defaultChecked={a === 7} /><span>{a}</span></label>
          })}
        </div>
      </fieldset>
      <div className="found" aria-live="polite">{groups.map((g, i) => <GroupCard key={g.slug} g={g} i={i} />)}</div>
    </form>
  )
}

function GroupCard({ g, i }: { g: Group; i: number }) {
  return (
    <div className={`gcard g${i}`}>
      <div className="gcols">
      <div><h3>{g.name}</h3><p className="lead">{g.focus}</p></div>
      <ul>{g.learns.map((l) => <li key={l}>{l}</li>)}</ul>
      <dl><dt>Days</dt><dd>{g.days}</dd><dt>Time</dt><dd>{g.time}</dd></dl>
      </div>
      {groupsAreSample && <Sample>Sample group and times</Sample>}
    </div>
  )
}
