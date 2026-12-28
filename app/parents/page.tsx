import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { bring, faqs, groups } from '@/lib/content'

export const metadata: Metadata = { title: 'For parents' }

export default function Parents() {
  return (
    <>
      <PageHead title="For parents">Check whether training is on, what to pack and who to call.</PageHead>
      <section className="notice" aria-label="Training notice"><div className="wrap"><strong>Training is on today</strong><span>The academy changes this line from a phone when rain or a holiday stops a session.</span><Sample>Sample, not a real notice</Sample></div></section>
      <section className="band">
        <div className="wrap">
          <h2>The week</h2>
          <Sample>Sample days and times</Sample>
          <table className="stack"><thead><tr><th scope="col">Group</th><th scope="col">Ages</th><th scope="col">Days</th><th scope="col">Time</th></tr></thead>
            <tbody>{groups.map((g) => <tr key={g.slug}><th scope="row">{g.name}</th><td data-l="Ages">{g.from} to {g.to}</td><td data-l="Days">{g.days}</td><td data-l="Time">{g.time}</td></tr>)}</tbody></table>
        </div>
      </section>
      <section className="band sky">
        <div className="wrap split">
          <div><h2>In the bag</h2><Sample>Sample list</Sample></div>
          <ul className="ticks">{bring.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div><h2>Questions parents ask</h2><p>Safety has its own page. <Link href="/safety/">Read how we keep children safe</Link></p></div>
          <div className="faq">{faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p>{f.sample && <Sample />}</details>)}</div>
        </div>
      </section>
      <JoinBand />
    </>
  )
}
