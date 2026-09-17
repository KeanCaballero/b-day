import { useState } from 'react'
import type { Photo } from '../config/birthday'
import { vars } from '../lib/css'
import { photoSrcSet } from '../lib/photo'
import './PhotoFrame.css'

interface PhotoFrameProps {
  photo: Photo
  alt: string
  sizes: string
  featured?: boolean
  eager?: boolean
  className?: string
}

function Corner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <svg className={`photo-frame__corner photo-frame__corner--${position}`} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M2 30V10C2 5.6 5.6 2 10 2H30" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 22V13C8 10.2 10.2 8 13 8H22" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M2 -3L7 2L2 7L-3 2Z" fill="currentColor" />
    </svg>
  )
}

/** A photo held inside a glowing "memory crystal" frame that opens when it appears. */
export function PhotoFrame({ photo, alt, sizes, featured = false, eager = true, className = '' }: PhotoFrameProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <figure
      className={`photo-frame ${className}`}
      data-featured={featured}
      data-loaded={loaded}
      style={vars({ '--ar': (photo.width / photo.height).toFixed(4) })}
    >
      <span className="photo-frame__glow" aria-hidden="true" />
      <span className="photo-frame__crystal">
        <img
          src={photo.src}
          srcSet={photoSrcSet(photo)}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          alt={alt}
          decoding="async"
          loading={eager ? 'eager' : 'lazy'}
          draggable={false}
          style={{ objectPosition: photo.focus }}
          onLoad={() => setLoaded(true)}
        />
        <span className="photo-frame__shine" aria-hidden="true" />
        <span className="photo-frame__flash" aria-hidden="true" />
      </span>
      <span className="photo-frame__border" aria-hidden="true" />
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />
    </figure>
  )
}
