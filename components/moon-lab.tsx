'use client'

import { useEffect, useMemo, useState } from 'react'
import { NAKSHATRAS, moonAt } from '@/lib/moon'

const LAST = 5
const R = 200

/** A point on the dial. 0° is at the top and degrees run anticlockwise, as the Moon moves. */
const at = (deg: number, r: number) => {
  const a = ((-90 - deg) * Math.PI) / 180
  return [(r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)]
}

const slice = (i: number, inner: number, outer: number) => {
  const from = (i * 360) / 27 + 0.5
  const to = ((i + 1) * 360) / 27 - 0.5
  return `M${at(from, outer)} A${outer} ${outer} 0 0 0 ${at(to, outer)} L${at(to, inner)} A${inner} ${inner} 0 0 1 ${at(from, inner)}Z`
}

/** The lit part of the Moon, seen from India. */
const lit = (phase: number, r: number) => {
  const waxing = phase < 180
  const x = Math.abs(Math.cos((phase * Math.PI) / 180)) * r
  const bulge = phase > 90 && phase < 270
  return `M0 ${-r} A${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r} A${x.toFixed(2)} ${r} 0 0 ${waxing === bulge ? 1 : 0} 0 ${-r}Z`
}

const phaseName = (p: number) => {
  if (p < 8 || p > 352) return 'new moon'
  if (p > 172 && p < 188) return 'full moon'
  return p < 180 ? 'waxing' : 'waning'
}

const when = (t: number) =>
  new Intl.DateTimeFormat('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  }).format(t)

export function MoonLab() {
  const [now, setNow] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [shift, setShift] = useState(0)

  useEffect(() => {
    setNow(Date.now())
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setStep(LAST)
    else setPlaying(true)
  }, [])

  useEffect(() => {
    if (!playing) return
    if (step >= LAST) return setPlaying(false)
    const timer = setTimeout(() => setStep(step + 1), 750)
    return () => clearTimeout(timer)
  }, [playing, step])

  const time = now === null ? null : now + shift * 3_600_000
  const m = useMemo(() => (time === null ? null : moonAt(time)), [time])

  const lines = [
    { code: 'const days = daysSince2000(now)', name: 'days', value: m?.days.toFixed(2) },
    { code: 'const moon = longitude(days)', name: 'moon', value: m && `${m.moon.toFixed(1)}°` },
    { code: 'const sky = moon - ayanamsa(days)', name: 'sky', value: m && `${m.sky.toFixed(1)}°` },
    { code: 'const star = floor(sky / (360 / 27))', name: 'star', value: m?.star },
    { code: 'return NAKSHATRAS[star]', name: 'result', value: m?.name },
  ]

  const dot = m && step >= 3 ? at(m.sky, 141) : null
  const found = m && step >= 4 ? m.star : -1

  return (
    <div className="lab">
      <svg viewBox="-204 -204 408 408" role="img" aria-label={m ? `The Moon is in ${m.name}` : 'The 27 nakshatras'}>
        <circle r={R + 3} className="d-edge" />
        <circle r={160} className="d-night" />
        {NAKSHATRAS.map((n, i) => (
          <path key={n} d={slice(i, 164, R)} className={i === found ? 'd-on' : 'd-off'} />
        ))}
        <circle r={141} className="d-orbit" />
        <g className="d-moon">
          <circle r={92} className="d-dark" />
          {m && <path d={lit(m.phase, 92)} className="d-lit" />}
          <g className="d-sea">
            <ellipse cx={-28} cy={-32} rx={27} ry={21} />
            <ellipse cx={20} cy={-36} rx={17} ry={14} />
            <ellipse cx={42} cy={-10} rx={18} ry={15} />
            <ellipse cx={-46} cy={8} rx={20} ry={29} />
            <ellipse cx={-14} cy={36} rx={16} ry={11} />
            <circle cx={12} cy={64} r={6} />
          </g>
        </g>
        {dot && <line x1={at(m!.sky, 97)[0]} y1={at(m!.sky, 97)[1]} x2={dot[0]} y2={dot[1]} className="d-ray" />}
        {dot && <circle cx={dot[0]} cy={dot[1]} r={9} className="d-dot" />}
      </svg>

      <div className="code">
        <p className="answer" aria-live="polite">
          {m && step >= LAST ? (
            <>The Moon is in <b>{m.name}</b>, {phaseName(m.phase)}</>
          ) : (
            'Where is the Moon right now?'
          )}
        </p>
        <ol>
          {lines.map((l, i) => (
            <li key={l.name} className={step === i + 1 ? 'now' : step > i ? 'done' : ''}>
              <code>{l.code}</code>
              <output>{step > i && l.value !== undefined && l.value !== null ? l.value : ''}</output>
            </li>
          ))}
        </ol>
        <div className="controls">
          <button
            type="button"
            onClick={() => { setPlaying(false); setStep(step >= LAST ? 1 : step + 1) }}
          >
            {step >= LAST ? 'Step through it' : 'Next line'}
          </button>
          <label htmlFor="shift">
            <span suppressHydrationWarning>{time === null ? 'Now' : when(time)}</span>
            <input
              id="shift" type="range" min={-336} max={336} step={6} value={shift}
              aria-label="Move the time, up to 14 days back or ahead"
              onChange={(e) => { setShift(Number(e.target.value)); setPlaying(false); setStep(LAST) }}
            />
          </label>
        </div>
      </div>
    </div>
  )
}
