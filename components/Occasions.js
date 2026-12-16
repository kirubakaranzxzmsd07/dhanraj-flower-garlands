'use client'

import { useState } from 'react'
import { occasions } from '@/data/garlands'
import { whatsapp } from '@/data/site'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Title from './Title'
import './Occasions.css'

// Five arches, like a temple doorway. The open one grows and tells you more.
// A mouse opens them by pointing; on phones you tap.
export default function Occasions() {
  const { t } = useLang()
  const [open, setOpen] = useState(0)

  return (
    <section id="occasions" className="occasions">
      <header className="occasions-head">
        <p className="eyebrow">{t(text.occasions.eyebrow)}</p>
        <Title text={text.occasions.title} />
      </header>

      <div className="arches">
        {occasions.map((o, i) => (
          <article key={o.word} className={`arch ${open === i ? 'is-open' : ''}`} style={{ '--bg': o.colour, '--len': o.word.length }} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
            <button className="arch-tab" onClick={() => setOpen(i)} aria-expanded={open === i}>
              <span>{t(o.name)}</span>
            </button>
            <div className="arch-body">
              <span className="arch-ta" lang="ta" aria-hidden="true">
                {o.word}
              </span>
              <h3>{t(o.name)}</h3>
              <p>{t(o.line)}</p>
              <a className="btn btn-dark" href={whatsapp(t(text.occasions.message)(t(o.name)))} target="_blank" rel="noreferrer">
                {t(text.occasions.plan)} <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
