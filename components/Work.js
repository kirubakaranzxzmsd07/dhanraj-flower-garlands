'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { hasPhotos, loadPhotos, photoUrl } from '@/lib/photos'
import { site } from '@/data/site'
import { work } from '@/data/work'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Title from './Title'
import './Work.css'

// A photo from the admin page, in the same shape as the samples in data/work.js.
// Empty English boxes show the Tamil text.
const toCard = (p) => ({
  src: photoUrl(p.path),
  title: { ta: p.title_ta, en: p.title_en || p.title_ta },
  tag: { ta: p.tag_ta, en: p.tag_en || p.tag_ta },
})

// Photos of your garlands. On laptops the row slides sideways as you scroll,
// on phones you swipe it.
export default function Work() {
  const { t } = useLang()
  const section = useRef(null)
  const row = useRef(null)
  const [cards, setCards] = useState(work)

  // Real photos replace the samples once the admin page has at least one.
  // If they can't load, the samples stay.
  useEffect(() => {
    if (!hasPhotos) return
    loadPhotos()
      .then((photos) => photos.length && setCards(photos.map(toCard)))
      .catch(() => {})
  }, [])

  // a different number of photos changes the row's width, so measure again
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [cards])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, row.current.scrollWidth - innerWidth + row.current.offsetLeft * 2)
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
          {cards.map((w) => (
            <figure key={w.src} className="work-card">
              <div className="work-photo">
                <img src={w.src} alt={t(w.title)} loading="lazy" decoding="async" />
              </div>
              <figcaption>
                {t(w.tag) && <small>{t(w.tag)}</small>}
                {t(w.title)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
