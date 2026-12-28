import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, Sample } from '@/components/ui'
import { newsIsDraft, posts } from '@/lib/content'
import { Scene } from '@/components/art'

export const metadata: Metadata = { title: 'News' }

export default function News() {
  return (
    <>
      <PageHead title="News from the pitch" tone="sun">Trips, visitors and dates for your diary.</PageHead>
      <section className="band"><div className="wrap newslist">{posts.map((p) => (
        <article key={p.slug}>
          <Link href={`/news/${p.slug}/`} className="pic" tabIndex={-1} aria-hidden="true"><Scene art={p.art} /></Link>
          <div><p className="when">{p.dateText}</p><h2><Link href={`/news/${p.slug}/`}>{p.title}</Link></h2><p>{p.intro}</p>{p.sample ? <Sample /> : newsIsDraft && <Sample>Draft, awaiting approval</Sample>}</div>
        </article>
      ))}</div></section>
    </>
  )
}
