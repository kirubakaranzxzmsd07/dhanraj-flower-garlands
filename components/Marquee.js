'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { text } from '@/data/text'
import { useLang } from './Lang'
import './Marquee.css'

const flowers = [
  ['மல்லிகை', 'Jasmine'],
  ['ரோஜா', 'Rose'],
  ['செண்டுமல்லி', 'Marigold'],
  ['சம்பங்கி', 'Tuberose'],
  ['தாமரை', 'Lotus'],
  ['கனகாம்பரம்', 'Crossandra'],
  ['துளசி', 'Tulsi'],
]
// Two ribbons across the seam. They run faster while you scroll.
export default function Marquee() {
  const { t } = useLang()
  const uses = t(text.marquee.uses)
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const loops = [
        gsap.to('.band-gold .band-track', { xPercent: -50, duration: 45, ease: 'none', repeat: -1 }),
        gsap.fromTo('.band-rose .band-track', { xPercent: -50 }, { xPercent: 0, duration: 45, ease: 'none', repeat: -1 }),
      ]
      ScrollTrigger.create({
        trigger: ref.current,
        onUpdate: (self) => {
          const speed = 1 + Math.min(5, Math.abs(self.getVelocity()) / 300)
          loops.forEach((loop) => {
            loop.timeScale(speed)
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.1, overwrite: true })
          })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="marquee" aria-label={t(text.marquee.label)}>
      <div className="band band-rose" aria-hidden="true">
        <div className="band-track">
          {[...uses, ...uses, ...uses, ...uses].map((u, i) => (
            <span key={i}>{u} ✿</span>
          ))}
        </div>
      </div>
      <div className="band band-gold">
        <div className="band-track">
          {[...flowers, ...flowers].map(([ta, en], i) => (
            <span key={i}>
              <b lang="ta">{ta}</b> {en} ✿
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
