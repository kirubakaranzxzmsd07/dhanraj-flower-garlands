'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { garlands } from '@/data/garlands'
import { whatsapp } from '@/data/site'
import Title from './Title'
import './Collection.css'

// Pick a style and a colour, then turn the garland around in 3D
export default function Collection() {
  const [index, setIndex] = useState(0)
  const [colour, setColour] = useState(Object.keys(garlands[0].colours)[0])
  const canvas = useRef(null)
  const wanted = useRef(null)
  const g = garlands[index]

  useEffect(() => {
    wanted.current = g.pattern(g.colours[colour])
  }, [g, colour])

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
        <p className="eyebrow">01 — Garlands</p>
        <Title>
          Choose your <em>maalai</em>
        </Title>
      </header>

      <div className="collection-list" role="tablist" aria-label="Garland styles">
        {garlands.map((item, i) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={i === index}
            onClick={() => {
              setIndex(i)
              setColour(Object.keys(item.colours)[0])
            }}
          >
            <small>0{i + 1}</small>
            <strong>{item.name}</strong>
            <span lang="ta">{item.tamil}</span>
          </button>
        ))}
      </div>

      <div className="collection-stage">
        <span className="collection-ghost" lang="ta" aria-hidden="true">
          {g.tamil.split(' ')[0]}
        </span>
        <canvas ref={canvas} className="collection-canvas" aria-label={`${g.name} in 3D. Drag to turn it.`} />
        <p className="collection-hint">Drag to turn</p>
      </div>

      <div className="collection-panel" key={g.id}>
        <h3>{g.name}</h3>
        <p className="collection-line">{g.line}</p>
        <p className="collection-for">
          <small>Good for</small>
          {g.for}
        </p>
        <div className="collection-colours">
          <small>Colour · {colour}</small>
          <div>
            {Object.entries(g.colours).map(([name, hex]) => (
              <button key={name} style={{ '--c': hex }} aria-label={name} aria-pressed={name === colour} onClick={() => setColour(name)} />
            ))}
          </div>
        </div>
        <a
          className="btn btn-gold"
          href={whatsapp(`Hi! I'd like the ${g.name} in ${colour.toLowerCase()}. Could you tell me the price?`)}
          target="_blank"
          rel="noreferrer"
        >
          Ask for this one <span>→</span>
        </a>
      </div>
    </section>
  )
}
