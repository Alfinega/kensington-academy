import type { Metadata } from 'next'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { Badge, Picture } from '@/components/art'
import { coaches, ownWords, photos, press, promises, record } from '@/lib/content'

export const metadata: Metadata = { title: 'The academy' }

export default function Academy() {
  return (
    <>
      <PageHead title="A football home in Kisaasi and Kyanja">We train boys and girls from 3 to 17 years old, in orange and navy, on the north side of Kampala.</PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Our story</h2>
            <blockquote className="lead">{ownWords}</blockquote>
            <p className="quiet">The academy’s own words, on its Google listing</p>
          </div>
          <div className="prose blank">
            <Sample>Still to come from the academy</Sample>
            <p>Who started the academy, in which year, and what they saw that made them start.</p>
            <p>How many children came to the first session, and how many come now.</p>
            <p>One moment that parents still talk about.</p>
          </div>
        </div>
      </section>
      <section className="band navy">
        <div className="wrap">
          <h2>What we stand for</h2>
          <ul className="stand">{promises.map((p) => <li key={p.title}>{p.title}</li>)}</ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap split crestrow">
          <Badge className="crest" />
          <div>
            <h2>Yes we can</h2>
            <p className="lead">The words on our crest.</p>
            <dl className="facts wide-facts">{record.map((r) => <div key={r.title}><dt>{r.title}</dt><dd>{r.text} <span className="quiet">Source: {r.source}</span></dd></div>)}</dl>
            <h3>In the news</h3>
            <ul className="plain">{press.map((p) => <li key={p.href}><a href={p.href}>{p.title}</a>, {p.by}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>The people your child will meet</h2>
          <Sample>Names, photos and badges to come from the academy</Sample>
          <ul className="people">{coaches.map((c) => (
            <li key={c.role}><div className="face"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="46" r="22" /><path d="M16 120q4-44 44-44t44 44Z" /></svg></div><h3>{c.role}</h3><p>{c.text}</p></li>
          ))}</ul>
        </div>
      </section>
      <section className="feature flip">
        <Picture photo={photos.ground} />
        <div className="featuretext"><h2>Where we train</h2><p className="lead">Kisaasi Kyanja Road, Kampala.</p><p>A line on the pitch, the parking and the changing space will go here.</p><Sample>Exact ground to come from the academy</Sample></div>
      </section>
      <JoinBand />
    </>
  )
}
