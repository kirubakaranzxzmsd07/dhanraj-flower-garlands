'use client'

import { useEffect, useRef, useState } from 'react'
import { site, links, whatsapp } from '@/data/site'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Logo from './Logo'
import './Header.css'

export default function Header() {
  const { lang, setLang, t } = useLang()
  const [active, setActive] = useState('home')
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({})
  const nav = useRef(null)

  useEffect(() => {
    // Mark the section that crosses the middle of the screen
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' }
    )
    ;['home', ...links.map((l) => l.id), 'footer'].forEach((id) => watch.observe(document.getElementById(id)))

    // Hide on the way down, come back on the way up
    let last = 0
    const onScroll = () => {
      setHidden(scrollY > last && scrollY > 300)
      last = scrollY
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      watch.disconnect()
      removeEventListener('scroll', onScroll)
    }
  }, [])

  // Slide the dark pill under the active link (none on the first screen)
  useEffect(() => {
    const a = nav.current.querySelector('.is-active')
    setPill(a ? { left: a.offsetLeft, width: a.offsetWidth } : { width: 0 })
  }, [active, lang])

  // On phones a WhatsApp button stays in reach, except on the first screen, the order form and the footer
  const showFloat = !['home', 'order', 'footer'].includes(active)

  return (
    <>
      <header className={`header ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <div className="header-bar">
          <a href="#home" className="header-logo" onClick={() => setOpen(false)}>
            <Logo />
            <span>
              <b>{t(site.short)}</b>
              <small>{t(text.header.trade)}</small>
            </span>
          </a>

          <nav ref={nav} className="header-nav" aria-label="Main">
            <i className="header-pill" style={pill} />
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
                {t(l.label)}
              </a>
            ))}
          </nav>

          <button className="header-lang" onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')} aria-label={t(text.header.switchTo)}>
            <span className={lang === 'ta' ? 'on' : ''} lang="ta">
              தமிழ்
            </span>
            <span className={lang === 'en' ? 'on' : ''} lang="en">
              EN
            </span>
          </button>

          <a className="btn btn-gold header-cta" href={whatsapp(t(text.hero.hello))} target="_blank" rel="noreferrer">
            {t(text.header.whatsapp)} <span>→</span>
          </a>

          <button className="header-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t(text.header.menu)}>
            <i />
            <i />
          </button>
        </div>

        <nav className="header-panel" aria-label="Mobile" hidden={!open}>
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>
              {t(l.label)}
            </a>
          ))}
        </nav>
      </header>

      <a className={`wa-float ${showFloat ? 'is-on' : ''}`} href={whatsapp(t(text.hero.hello))} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3C7 3 3 6.6 3 11c0 2.2 1 4.2 2.7 5.7L5 21l4.3-2.2c.9.2 1.8.3 2.7.3 5 0 9-3.6 9-8s-4-8-9-8z" />
        </svg>
        {t(text.header.whatsapp)}
      </a>
    </>
  )
}
