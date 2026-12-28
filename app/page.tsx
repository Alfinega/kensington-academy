import Link from 'next/link'
import { Shirt, Ball, Hills, Scene } from '@/components/art'
import { AgeFinder, JoinBand, Sample } from '@/components/ui'
import { site, promises, promisesAreSample, newsIsDraft, posts, record } from '@/lib/content'

const line = [3, 6, 9, 12, 15, 17]

export default function Home() {
  const first = posts.find((p) => p.slug === 'chipukizi-cup-2026')!
  const rest = posts.filter((p) => !p.sample && p !== first)
  return (
    <>
      <section className="hero">
        <Hills />
        <div className="wrap herotext">
          <h1>{site.line}</h1>
          <div>
            <p className="lead">Football for boys and girls from 3 to 17, on {site.area}.</p>
            <p className="acts"><Link href="/join/" className="btn navy">Book a trial</Link><Link href="/training/" className="btn line">See the groups</Link></p>
          </div>
        </div>
        <div className="goal" role="img" aria-label="Six football shirts pegged to the crossbar of a goal, from a tiny one numbered 3 to a full-size one numbered 17">
          <div className="net" />
          <div className="pegs">{line.map((n, i) => <div key={n} className={`shirt s${i}`}><Shirt n={n} away={i % 2 === 1} /></div>)}</div>
          <Ball className="ball" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Find your child’s group</h2>
          <p className="lead">Tap their age, like picking a shirt number.</p>
          <AgeFinder />
        </div>
      </section>

      <section className="band navy">
        <div className="wrap">
          <h2>What we promise every player</h2>
          <dl className="promises three">{promises.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl>
          {promisesAreSample && <Sample>Sample wording under each heading</Sample>}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What the academy has done so far</h2>
          <ul className="record">{record.map((r) => <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p><p className="quiet">Source: {r.source}</p></li>)}</ul>
        </div>
      </section>

      <section className="feature">
        <Scene art={first.art} title="Drawing of the team bus on a red earth road" />
        <div className="featuretext">
          <p className="when">{first.dateText}</p>
          <h2>{first.title}</h2>
          <p className="lead">{first.body[1]}</p>
          {newsIsDraft && <p><Sample>Draft, awaiting the academy’s approval</Sample></p>}
          <Link href={`/news/${first.slug}/`} className="btn navy">Read about the trip</Link>
        </div>
      </section>

      <section className="band sun">
        <div className="wrap split">
          <div>{rest.slice(0, 1).map((p) => <div key={p.slug}><p className="when">{p.dateText}</p><h2><Link href={`/news/${p.slug}/`}>{p.title}</Link></h2><p>{p.intro}</p>{newsIsDraft && <Sample>Draft, awaiting approval</Sample>}</div>)}</div>
          <div>
            <h2>For parents</h2>
            <p>What to bring, when training is on, and how we keep children safe.</p>
            <p className="acts"><Link href="/parents/" className="btn navy">Parents’ page</Link><Link href="/safety/" className="btn line">Child safety</Link></p>
          </div>
        </div>
      </section>
      <JoinBand />
    </>
  )
}
