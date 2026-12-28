import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, Sample } from '@/components/ui'
import { site } from '@/lib/content'
import { Scene } from '@/components/art'

export const metadata: Metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <>
      <PageHead title="Come and find us" tone="sun">{site.area}, Uganda.</PageHead>
      <section className="feature">
        <Scene art="goal" title="Drawing of a goal at sunset" />
        <div className="featuretext">
          <h2>Talk to us</h2>
          <dl className="facts">
            <dt>Phone</dt><dd>{site.phone || <Sample>Number to come from the academy</Sample>}</dd>
            <dt>WhatsApp</dt><dd>{site.whatsapp || <Sample>Number to come from the academy</Sample>}</dd>
            <dt>Email</dt><dd>{site.email || <Sample>Address to come from the academy</Sample>}</dd>
            <dt>Online</dt><dd>{site.socials.map((s, i) => <span key={s.name}>{i > 0 && ', '}<a href={s.href}>{s.name}</a></span>)}</dd>
            <dt>Ground</dt><dd>{site.area}</dd>
            <dt>Landmark</dt><dd><Sample>The nearest stage, shop or church</Sample></dd>
          </dl>
          <Link href="/join/" className="btn navy">Book a trial</Link>
        </div>
      </section>
      <section className="band"><div className="wrap split"><h2>Getting here</h2><div><p className="lead">Directions by taxi, boda and car will go here, with a map pinned on the gate.</p><Sample /></div></div></section>
    </>
  )
}
