import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { newsIsDraft, posts } from '@/lib/content'
import { Scene } from '@/components/art'
import { Sample } from '@/components/ui'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  return { title: post?.title, description: post?.intro }
}

export default async function Post({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) notFound()
  return (
    <article className="post">
      <div className="feature">
        <Scene art={post.art} />
        <div className="featuretext"><p className="when">{post.dateText}</p><h1>{post.title}</h1>{post.sample ? <Sample /> : newsIsDraft && <Sample>Draft from the academy’s public posts, awaiting its approval</Sample>}</div>
      </div>
      <div className="wrap prose">
        {post.body.map((b) => <p key={b}>{b}</p>)}
        <p><Link href="/news/">All news</Link></p>
      </div>
    </article>
  )
}
