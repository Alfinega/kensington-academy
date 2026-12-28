'use client'
import { useState } from 'react'
import type { Video } from '@/lib/content'
import { Picture, Scene } from './art'

/** Nothing is asked of YouTube until someone taps, which also saves a parent's data. */
export function Videos({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState('')
  return (
    <ul className="videos">{videos.map((v) => (
      <li key={v.id}>
        <div className="screen">
          {playing === v.id
            ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
            : <button type="button" onClick={() => setPlaying(v.id)} aria-label={`Play ${v.title}`}>
                {v.photo ? <Picture photo={{ ...v.photo, alt: '' }} /> : <Scene art={v.art ?? 'pitch'} />}
                <svg viewBox="0 0 80 56" className="play" aria-hidden="true" focusable="false"><rect width="80" height="56" rx="10" /><path d="M31 15v26l24-13Z" /></svg>
              </button>}
        </div>
        <h3>{v.title}</h3>
        <p>{v.text}</p>
        <p><a href={`https://www.youtube.com/watch?v=${v.id}`}>Open {v.title} on YouTube</a></p>
      </li>
    ))}</ul>
  )
}
