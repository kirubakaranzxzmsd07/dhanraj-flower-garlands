'use client'

import { useState } from 'react'
import { occasions } from '@/data/garlands'
import { whatsapp } from '@/data/site'
import Title from './Title'
import './Occasions.css'

// Five arches, like a temple doorway. The open one grows and tells you more.
export default function Occasions() {
  const [open, setOpen] = useState(0)

  return (
    <section id="occasions" className="occasions">
      <header className="occasions-head">
        <p className="eyebrow">03 — Occasions</p>
        <Title>
          For every <em>function</em>
        </Title>
      </header>

      <div className="arches">
        {occasions.map((o, i) => (
          <article key={o.name} className={`arch ${open === i ? 'is-open' : ''}`} style={{ '--bg': o.colour }} onMouseEnter={() => setOpen(i)}>
            <button className="arch-tab" onClick={() => setOpen(i)} aria-expanded={open === i}>
              <span>{o.name}</span>
            </button>
            <div className="arch-body">
              <span className="arch-ta" lang="ta" aria-hidden="true">
                {o.tamil}
              </span>
              <h3>{o.name}</h3>
              <p>{o.line}</p>
              <a className="btn btn-dark" href={whatsapp(`Hi! I'd like to plan garlands for: ${o.name}.`)} target="_blank" rel="noreferrer">
                Plan with us <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
