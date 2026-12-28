import type { Metadata } from 'next'
import { PageHead, Sample } from '@/components/ui'
import { safety } from '@/lib/content'

export const metadata: Metadata = { title: 'Child safety' }

export default function Safety() {
  return (
    <>
      <PageHead title="Keeping children safe" tone="navy">What every family should expect from the adults around the pitch.</PageHead>
      <section className="band"><div className="wrap">
        <Sample>Proposed wording. The academy publishes only the lines it already follows.</Sample>
        <dl className="promises dark">{safety.map((s) => <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>)}</dl>
      </div></section>
      <section className="band sun"><div className="wrap split"><h2>If something worries you</h2><div>
        <p className="lead">Tell the child safety lead, or any coach you trust.</p>
        <dl className="facts"><dt>Safety lead</dt><dd><Sample>Name and number to come</Sample></dd><dt>Sauti child helpline</dt><dd>116, free to call</dd><dt>Police</dt><dd>999 or 112</dd></dl>
      </div></div></section>
    </>
  )
}
