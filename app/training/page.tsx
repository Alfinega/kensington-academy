import type { Metadata } from 'next'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { groups, bring } from '@/lib/content'
import { Scene, Shirt } from '@/components/art'

export const metadata: Metadata = { title: 'Training' }

export default function Training() {
  return (
    <>
      <PageHead title="Training that grows with the player" tone="orange">Five groups by age, so a four-year-old and a fourteen-year-old each get the session they need.</PageHead>
      <section className="band">
        <div className="wrap">
          <Sample>Sample groups, days and times</Sample>
          <ol className="groups">{groups.map((g, i) => (
            <li key={g.slug} id={g.slug}>
              <div className="ghead">
                <div className={`gshirt w${i}`}><Shirt n={g.to} away={i % 2 === 1} /></div>
                <div><h2>{g.name}</h2><p className="when">Ages {g.from} to {g.to}</p></div>
              </div>
              <div><p className="lead">{g.focus}</p><ul>{g.learns.map((l) => <li key={l}>{l}</li>)}</ul></div>
              <dl><dt>Days</dt><dd>{g.days}</dd><dt>Time</dt><dd>{g.time}</dd></dl>
            </li>
          ))}</ol>
        </div>
      </section>
      <section className="feature">
        <Scene art="bibs" title="Drawing of training bibs, a water bottle and a cone" />
        <div className="featuretext"><h2>What to bring</h2><ul className="ticks">{bring.map((b) => <li key={b}>{b}</li>)}</ul><Sample>Sample list</Sample></div>
      </section>
      <JoinBand />
    </>
  )
}
