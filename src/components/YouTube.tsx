'use client'

import React, { useState } from 'react'

import { track } from '@/lib/track'

/** Click-to-play YouTube: shows the thumbnail and loads the privacy-enhanced player only after a click. */
export function YouTube({ id, title, caption }: { id: string; title: string; caption?: string }) {
  const [play, setPlay] = useState(false)
  return (
    <figure className="rx-video">
      <div className="rx-video__frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" 
            onClick={() => {
              track({ name: 'video_play', content_name: title.slice(0, 80) })
              setPlay(true)
            }}
            aria-label={`▶ ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={title} loading="lazy" decoding="async" width={480} height={360} />
            <span className="rx-video__play" aria-hidden="true" />
          </button>
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
