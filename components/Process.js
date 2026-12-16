'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Logo from './Logo'
import Title from './Title'
import './Process.css'

// A gold thread runs down as you scroll and ties on each step like a flower
export default function Process() {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.process-thread', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.process-steps', start: 'top 65%', end: 'bottom 65%', scrub: true },
      })
      gsap.utils.toArray('.process-step').forEach((step) => {
        const show = { trigger: step, start: 'top 72%' }
        gsap.from(step, { opacity: 0, y: 40, duration: 1, ease: 'expo.out', scrollTrigger: show })
        gsap.from(step.querySelector('.logo'), { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(2)', scrollTrigger: show })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={ref} className="process">
      <header className="process-head">
        <p className="eyebrow">{t(text.process.eyebrow)}</p>
        <Title text={text.process.title} />
      </header>

      <div className="process-steps">
        <i className="process-thread" aria-hidden="true" />
        <ol>
          {t(text.process.steps).map((s, i) => (
            <li key={i} className="process-step">
              <Logo />
              <small>0{i + 1}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
