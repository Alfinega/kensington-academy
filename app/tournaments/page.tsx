import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { trips } from '@/lib/content'
import { Scene } from '@/components/art'

export const metadata: Metadata = { title: 'Tournaments' }

export default function Tournaments() {
  return (
    <>
      <PageHead title="Bigger pitches, further from home" tone="navy">Our players have travelled as far as Kenya to compete.</PageHead>
      <section className="feature">
        <Scene art="bus" title="Drawing of the team bus on a red earth road" />
        <div className="featuretext">
          <p className="when">{trips[0].when}, {trips[0].where}</p><h2>{trips[0].name}</h2><p className="lead">{trips[0].text}</p>
          <p><Sample>{trips[0].result}</Sample></p>
          <Link href="/news/chipukizi-cup-2026/" className="btn navy">Read about the trip</Link>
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
