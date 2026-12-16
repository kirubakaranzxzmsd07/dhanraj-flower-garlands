'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { site } from '@/data/site'
import { work } from '@/data/work'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Title from './Title'
import './Work.css'

// Photos of your garlands. On laptops the row slides sideways as you scroll,
// on phones you swipe it.
export default function Work() {
  const { t } = useLang()
  const section = useRef(null)
  const row = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => row.current.scrollWidth - innerWidth + row.current.offsetLeft * 2
      gsap.to(row.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="work" ref={section} className="work">
      <div ref={row} className="work-row">
        <header className="work-head">
          <p className="eyebrow">{t(text.work.eyebrow)}</p>
          <Title text={text.work.title} />
          <p>
            {t(text.work.before)}
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            {t(text.work.after)}
          </p>
        </header>

        <div className="work-track">
          {work.map((w, i) => (
            <figure key={w.src} className="work-card">
              <div className="work-photo">
                <img src={w.src} alt={t(w.title)} loading="lazy" decoding="async" />
              </div>
              <figcaption>
                <small>
                  {String(i + 1).padStart(2, '0')} · {t(w.tag)}
                </small>
                {t(w.title)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
