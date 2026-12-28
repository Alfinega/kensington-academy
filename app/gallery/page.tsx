import type { Metadata } from 'next'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { gallery } from '@/lib/content'
import { Scene } from '@/components/art'

export const metadata: Metadata = { title: 'Gallery' }

export default function Gallery() {
  return (
    <>
      <PageHead title="Pictures from the pitch" tone="orange">Drawings hold these places until the academy sends photos that parents have agreed to.</PageHead>
      <section className="tiles">{gallery.map((g) => (
        <figure key={g.title}><Scene art={g.art} title={`Drawing: ${g.title}`} /><figcaption><strong>{g.title}</strong>{g.text}</figcaption></figure>
      ))}</section>
      <section className="band"><div className="wrap split"><h2>Why some faces are missing</h2><div><p className="lead">We only show a child when their family has said yes.</p><p>If you see your child here and would like the picture taken down, tell us and we remove it.</p><Sample>Sample rule, for the academy to confirm</Sample></div></div></section>
      <JoinBand />
    </>
  )
}
