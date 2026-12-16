'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { garlands } from '@/data/garlands'
import { whatsapp } from '@/data/site'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Title from './Title'
import './Collection.css'

// Pick a style and a colour, then turn the garland around in 3D
export default function Collection() {
  const { lang, t } = useLang()
  const [index, setIndex] = useState(0)
  const [colour, setColour] = useState(0)
  const canvas = useRef(null)
  const wanted = useRef(null)
  const g = garlands[index]
  const c = g.colours[colour]
  const other = lang === 'ta' ? 'en' : 'ta'

  useEffect(() => {
    wanted.current = g.pattern(c.hex)
  }, [g, c])

  useEffect(() => {
    const el = canvas.current
    let stage
    let alive = true
    let turn = 0
    let drag = null
    const down = (e) => (drag = e.clientX)
    const move = (e) => {
      if (drag === null) return
      turn += (e.clientX - drag) * 0.01
      drag = e.clientX
    }
    const up = () => (drag = null)
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)

    Promise.all([import('@/lib/stage'), import('@/lib/garland')]).then(([{ createStage }, { buildGarland }]) => {
      if (!alive) return
      let shown = null
      let current = null

      // Untie the old garland and tie the new one
      function swap(pattern) {
        const old = current
        if (old) {
          old.tween.kill()
          old.tween = gsap.to(old.state, {
            p: 0,
            duration: 0.5,
            ease: 'power2.in',
            onUpdate: () => old.setProgress(old.state.p),
            onComplete: () => {
              stage.scene.remove(old.group)
              old.dispose()
            },
          })
        }
        const next = (current = buildGarland(pattern))
        next.state = { p: 0 }
        next.setProgress(0)
        stage.scene.add(next.group)
        next.tween = gsap.to(next.state, {
          p: 1,
          duration: 1.6,
          delay: old ? 0.35 : 0,
          ease: 'power1.inOut',
          onUpdate: () => next.setProgress(next.state.p),
        })
      }

      stage = createStage(el, (time) => {
        if (wanted.current !== shown) swap((shown = wanted.current))
        const r = current.group.rotation
        r.y += (turn + Math.sin(time * 0.4) * 0.35 - r.y) * 0.06
        current.update(time)
      })
    })

    return () => {
      alive = false
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      stage?.dispose()
    }
  }, [])

  return (
    <section id="garlands" className="collection">
      <header className="collection-head">
        <p className="eyebrow">{t(text.garlands.eyebrow)}</p>
        <Title text={text.garlands.title} />
      </header>

      <div className="collection-list" role="tablist" aria-label={t(text.garlands.styles)}>
        {garlands.map((item, i) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={i === index}
            onClick={(e) => {
              setIndex(i)
              setColour(0)
              // on phones the chips scroll sideways, so keep the picked one in view
              e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
            }}
          >
            <small>0{i + 1}</small>
            <strong>{t(item.name)}</strong>
            <span lang={other}>{item.name[other]}</span>
          </button>
        ))}
      </div>

      <div className="collection-stage">
        <span className="collection-ghost" lang="ta" aria-hidden="true">
          {g.word}
        </span>
        <canvas ref={canvas} className="collection-canvas" aria-label={t(text.garlands.canvas)} />
        <p className="collection-hint">{t(text.garlands.drag)}</p>
      </div>

      <div className="collection-panel" key={g.id}>
        <h3>{t(g.name)}</h3>
        <p className="collection-line">{t(g.line)}</p>
        <p className="collection-for">
          <small>{t(text.garlands.goodFor)}</small>
          {t(g.for)}
        </p>
        <div className="collection-colours">
          <small>
            {t(text.garlands.colour)} · {t(c.name)}
          </small>
          <div>
            {g.colours.map((item, i) => (
              <button key={item.hex} style={{ '--c': item.hex }} aria-label={t(item.name)} aria-pressed={i === colour} onClick={() => setColour(i)} />
            ))}
          </div>
        </div>
        <a className="btn btn-gold" href={whatsapp(t(text.garlands.message)(t(g.name), t(c.name)))} target="_blank" rel="noreferrer">
          {t(text.garlands.ask)} <span>→</span>
        </a>
      </div>
    </section>
  )
}
