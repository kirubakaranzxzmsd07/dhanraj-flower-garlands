'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { site, whatsapp } from '@/data/site'
import { garlands } from '@/data/garlands'
import Title from './Title'
import './Hero.css'

const steps = ['The thread', 'Jasmine and roses, one by one', 'The gold tassel']

// Scrolling ties the garland: flowers fly onto the thread one by one
export default function Hero() {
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
      garland = buildGarland(wedding.pattern(wedding.colours.Red))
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
      <span className="hero-tamil" lang="ta" aria-hidden="true">
        மாலை
      </span>
      <canvas ref={canvas} className="hero-canvas" aria-label="A flower garland being tied" />

      <div className="hero-copy">
        <p className="eyebrow">
          {site.name} · <span lang="ta">{site.tamil}</span>
        </p>
        <Title as="h1">
          Tied by <em>hand.</em>
        </Title>
        <p className="hero-text">Wedding, temple and welcome garlands of jasmine, rose and marigold, made fresh for your day.</p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#garlands">
            See garlands <span>↓</span>
          </a>
          <a className="btn btn-ghost" href={whatsapp('Hi! I would like to order a garland.')} target="_blank" rel="noreferrer">
            WhatsApp us <span>→</span>
          </a>
        </div>
      </div>

      <ol className="hero-steps">
        {steps.map((s, i) => (
          <li key={s}>
            <small>0{i + 1}</small>
            {s}
          </li>
        ))}
      </ol>

      <div className="hero-scroll">
        <p>Scroll to tie the garland</p>
        <i />
      </div>
    </section>
  )
}
