import { useId } from 'react'
import { sparklePath, svgId } from '../lib/css'
import './Mascot.css'

export type MascotMood = 'happy' | 'joy'

interface MascotProps {
  mood?: MascotMood
  className?: string
}

const BODY = 'M100 52C146 52 180 98 182 136C184 168 150 180 100 180C50 180 16 168 18 136C20 98 54 52 100 52Z'

/**
 * The little glowing slime companion with a crown (its name lives in the config).
 * Purely decorative: every line it "says" is also shown as real text nearby.
 */
export function Mascot({ mood = 'happy', className = '' }: MascotProps) {
  const uid = svgId(useId())
  const url = (name: string) => `url(#${uid}-${name})`
  const id = (name: string) => `${uid}-${name}`

  return (
    <div className={`mascot ${className}`} data-mood={mood} aria-hidden="true">
      <svg className="mascot__svg" viewBox="0 0 200 200" overflow="visible">
        <defs>
          <radialGradient id={id('body')} cx="0.42" cy="0.34" r="0.78">
            <stop offset="0" stopColor="#ecfdff" />
            <stop offset="0.26" stopColor="#9be8ff" />
            <stop offset="0.6" stopColor="#3ea9f7" />
            <stop offset="1" stopColor="#1b58c9" />
          </radialGradient>
          <radialGradient id={id('aura')}>
            <stop offset="0" stopColor="#5bf5ff" stopOpacity="0.5" />
            <stop offset="0.55" stopColor="#38a8ff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#38a8ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('eye')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1a50" />
            <stop offset="0.58" stopColor="#1c4bb4" />
            <stop offset="1" stopColor="#63d2ff" />
          </linearGradient>
          <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff5c8" />
            <stop offset="0.5" stopColor="#f6cf72" />
            <stop offset="1" stopColor="#b5812c" />
          </linearGradient>
          <linearGradient id={id('gem')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#effeff" />
            <stop offset="0.5" stopColor="#4fd4ff" />
            <stop offset="1" stopColor="#1463d8" />
          </linearGradient>
        </defs>

        <ellipse className="mascot__aura" cx="100" cy="118" rx="104" ry="96" fill={url('aura')} />
        <ellipse cx="100" cy="184" rx="60" ry="8" fill="#01081f" opacity="0.5" />

        <g className="mascot__body">
          <path d="M30 152C14 152 8 139 14 130C21 123 33 131 38 143Z" fill={url('body')} opacity="0.8" />
          <path d="M170 152C186 152 192 139 186 130C179 123 167 131 162 143Z" fill={url('body')} opacity="0.8" />
          <path d={BODY} fill={url('body')} />
          <path d={BODY} fill="none" stroke="#e4fbff" strokeOpacity="0.6" strokeWidth="1.6" />
          <ellipse cx="68" cy="82" rx="18" ry="9" transform="rotate(-32 68 82)" fill="#fff" opacity="0.72" />
          <circle cx="52" cy="101" r="4" fill="#fff" opacity="0.55" />
          <path d={sparklePath(146, 94, 6)} fill="#fff" opacity="0.7" />
          <path d={sparklePath(40, 150, 4)} fill="#fff" opacity="0.5" />
          <circle cx="132" cy="164" r="2" fill="#fff" opacity="0.5" />

          <g className="mascot__eyes">
            {mood === 'joy' ? (
              <>
                <path d="M57 126Q72 108 87 126" stroke="#0b1b52" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M113 126Q128 108 143 126" stroke="#0b1b52" strokeWidth="6" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <ellipse cx="72" cy="121" rx="14" ry="18" fill={url('eye')} />
                <circle cx="66" cy="113" r="5.6" fill="#fff" />
                <circle cx="77.5" cy="128.5" r="2.5" fill="#fff" opacity="0.9" />
                <path d={sparklePath(74, 121, 4.4)} fill="#ffe7a0" />
                <ellipse cx="128" cy="121" rx="14" ry="18" fill={url('eye')} />
                <circle cx="122" cy="113" r="5.6" fill="#fff" />
                <circle cx="133.5" cy="128.5" r="2.5" fill="#fff" opacity="0.9" />
                <path d={sparklePath(130, 121, 4.4)} fill="#ffe7a0" />
              </>
            )}
          </g>

          <ellipse cx="49" cy="143" rx="11" ry="5.5" fill="#ff8fcf" opacity="0.45" />
          <ellipse cx="151" cy="143" rx="11" ry="5.5" fill="#ff8fcf" opacity="0.45" />
          <path d="M91 141Q100 155 109 141Q100 145 91 141Z" fill="#3b1a4f" />

          <g transform="rotate(-9 100 56)">
            <path d="M78 60L80 32L92 46L100 23L108 46L120 32L122 60Z" fill={url('gold')} stroke="#8a5a1c" strokeWidth="1" strokeLinejoin="round" />
            <rect x="76" y="56" width="48" height="8" rx="2.5" fill={url('gold')} stroke="#8a5a1c" strokeWidth="0.8" />
            <path d="M100 38L106 47L100 56L94 47Z" fill={url('gem')} />
            <circle cx="80" cy="32" r="2.8" fill="#fff8dc" />
            <circle cx="100" cy="23" r="3.2" fill="#fff8dc" />
            <circle cx="120" cy="32" r="2.8" fill="#fff8dc" />
          </g>
        </g>
      </svg>
    </div>
  )
}
