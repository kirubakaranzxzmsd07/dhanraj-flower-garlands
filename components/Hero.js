'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { whatsapp } from '@/data/site'
import { garlands } from '@/data/garlands'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Gopuram from './Gopuram'
import Title from './Title'
import './Hero.css'

// Scrolling ties the garland: flowers fly onto the thread one by one,
// in front of a temple gopuram
export default function Hero() {
  const { t } = useLang()
  const section = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const el = section.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tied = { base: still ? 1 : 0, scroll: 0 }
    let stage, garland
    let alive = true

    const trigger = still
      ? null
      : ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: '+=180%',
          pin: true,
          onUpdate: (self) => {
            tied.scroll = self.progress
            el.style.setProperty('--progress', self.progress)
            el.dataset.step = self.progress < 0.08 ? 0 : self.progress < 0.88 ? 1 : 2
          },
        })

    let pointer = 0
    const onPointer = (e) => (pointer = e.clientX / innerWidth - 0.5)
    addEventListener('pointermove', onPointer)

    Promise.all([import('@/lib/stage'), import('@/lib/garland')]).then(([{ createStage }, { buildGarland, fallingPetals }]) => {
      if (!alive) return
      const wedding = garlands[0]
      garland = buildGarland(wedding.pattern(wedding.colours[0].hex))
      const petals = fallingPetals()
      let shown = -1

      stage = createStage(canvas.current, (time) => {
        const target = tied.base * 0.15 + tied.scroll * 0.85
        if (Math.abs(target - shown) > 0.0005) {
          shown += (target - shown) * 0.1
          garland.setProgress(shown)
        }
        garland.update(time)
        garland.group.rotation.y = Math.sin(time * 0.3) * 0.15 + (shown - 0.5) * 0.5 + pointer * 0.3
        petals.userData.update(time)
      })
      stage.scene.add(garland.group, petals)

      // The thread draws itself, then the first flowers are tied
      if (still) return
      const thread = garland.thread.geometry
      const draw = { v: 0 }
      gsap.to(draw, {
        v: 1,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: () => thread.setDrawRange(0, Math.floor(draw.v * thread.index.count)),
      })
      gsap.to(tied, { base: 1, duration: 1.6, delay: 1.2, ease: 'power2.out' })
    })

    return () => {
      alive = false
      trigger?.kill()
      removeEventListener('pointermove', onPointer)
      stage?.dispose()
      garland?.dispose()
    }
  }, [])

  return (
    <section id="home" ref={section} className="hero" data-step="0">
      <Gopuram className="hero-gopuram" />
      <canvas ref={canvas} className="hero-canvas" aria-label={t(text.hero.canvas)} />

      <div className="hero-copy">
        <p className="eyebrow">{t(text.hero.eyebrow)}</p>
        <Title as="h1" text={text.hero.title} />
        <p className="hero-text">{t(text.hero.text)}</p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#garlands">
            {t(text.hero.see)} <span>↓</span>
          </a>
          <a className="btn btn-ghost" href={whatsapp(t(text.hero.hello))} target="_blank" rel="noreferrer">
            {t(text.hero.chat)} <span>→</span>
          </a>
        </div>
      </div>

      <ol className="hero-steps">
        {t(text.hero.steps).map((s, i) => (
          <li key={s}>
            <small>0{i + 1}</small>
            {s}
          </li>
        ))}
      </ol>

      <div className="hero-scroll">
        <p>{t(text.hero.scroll)}</p>
        <i />
      </div>
      <i className="temple-wall hero-wall" aria-hidden="true" />
    </section>
  )
}
