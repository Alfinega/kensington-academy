import type { Metadata } from 'next'
import { PageHead, Sample } from '@/components/ui'
import { TrialForm } from '@/components/TrialForm'
import { steps } from '@/lib/content'

export const metadata: Metadata = { title: 'Book a trial' }

export default function Join() {
  return (
    <>
      <PageHead title="Book a trial" tone="orange">Tell us your child’s age and we match them with the right group.</PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>How it works</h2>
            <ol className="numbered">{steps.map((s) => <li key={s.title}><strong>{s.title}</strong><br />{s.text}</li>)}</ol>
            <Sample>Sample steps</Sample>
            <p className="quiet">This form does not store anything. It writes a message that you send yourself on WhatsApp.</p>
          </div>
          <TrialForm />
        </div>
      </section>
    </>
  )
}
