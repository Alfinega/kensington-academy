import type { Metadata } from 'next'
import { PageHead, JoinBand, Sample } from '@/components/ui'
import { gallery, videos } from '@/lib/content'
import { Picture, Scene } from '@/components/art'
import { Videos } from '@/components/Videos'

export const metadata: Metadata = { title: 'Gallery' }

export default function Gallery() {
  return (
    <>
      <PageHead title="Pictures from the pitch" tone="orange">Videos and pictures from the academy’s own pages. Drawings hold the other places until families have agreed to photos of their children.</PageHead>
      <section className="band">
        <div className="wrap">
          <h2>Watch us play</h2>
          <p className="lead">A video loads from YouTube only when you tap it.</p>
          <Videos videos={videos} />
        </div>
      </section>
      <section className="tiles">{gallery.map((g) => (
        <figure key={g.title}>{g.photo ? <Picture photo={g.photo} /> : <Scene art={g.art!} title={`Drawing: ${g.title}`} />}<figcaption><strong>{g.title}</strong>{g.text}</figcaption></figure>
      ))}</section>
      <section className="band"><div className="wrap split"><h2>Why some faces are missing</h2><div><p className="lead">We only publish a photo of a child’s face when their family has said yes.</p><p>If you see your child here and would like the picture taken down, tell us and we remove it.</p><Sample>Sample rule, for the academy to confirm</Sample></div></div></section>
      <JoinBand />
    </>
  )
}
