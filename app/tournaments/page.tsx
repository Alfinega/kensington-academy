import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { past, photos, trips } from '@/lib/content'
import { Picture, Scene } from '@/components/art'

export const metadata: Metadata = { title: 'Tournaments' }

export default function Tournaments() {
  return (
    <>
      <PageHead title="Bigger pitches, further from home" tone="navy">Our players have travelled to Kenya and to South Africa with the team.</PageHead>
      <section className="feature">
        <Scene art="bus" title="Drawing of the team bus on a red earth road" />
        <div className="featuretext">
          <p className="when">{trips[0].when}, {trips[0].where}</p><h2>{trips[0].name}</h2><p className="lead">{trips[0].text}</p>
          <Link href="/news/chipukizi-cup-2026/" className="btn navy">Read about the trip</Link>
        </div>
      </section>
      <section className="feature flip">
        <Picture photo={photos.tour} />
        <div className="featuretext">
          <h2>Where we have been</h2>
          <ul className="past">{past.map((t) => <li key={t.name + t.when}><h3>{t.name}{t.when && `, ${t.when}`}</h3><p>{t.text}</p>{t.sample && <Sample>{t.sample}</Sample>}</li>)}</ul>
          <p><Link href="/gallery/">Watch the videos</Link></p>
        </div>
      </section>
      <section className="band sun">
        <div className="wrap split">
          <div><h2>{trips[1].name}</h2><Sample /></div>
          <div><p className="lead">{trips[1].text}</p><dl className="facts"><dt>When</dt><dd>{trips[1].when}</dd><dt>Where</dt><dd>{trips[1].where}</dd></dl></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Before a child travels</h2>
          <div><ol className="numbered"><li>Parents receive the plan: dates, transport, where the team sleeps and who is in charge.</li><li>A parent signs a consent form and lists any medicine or allergy.</li><li>The academy shares one phone number that is answered day and night.</li></ol><Sample>Sample steps, for the academy to confirm</Sample></div>
        </div>
      </section>
      <JoinBand />
    </>
  )
}
