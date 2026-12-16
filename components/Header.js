'use client'

import { useEffect, useRef, useState } from 'react'
import { site, links, whatsapp } from '@/data/site'
import Logo from './Logo'
import './Header.css'

export default function Header() {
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
    links.forEach((l) => watch.observe(document.getElementById(l.id)))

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

  // Slide the dark pill under the active link
  useEffect(() => {
    const a = nav.current.querySelector('.is-active')
    if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth })
  }, [active])

  return (
    <header className={`header ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <a href="#home" className="header-logo" onClick={() => setOpen(false)}>
          <Logo />
          {site.name}
        </a>

        <nav ref={nav} className="header-nav" aria-label="Main">
          <i className="header-pill" style={pill} />
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-gold header-cta" href={whatsapp('Hi! I would like to order a garland.')} target="_blank" rel="noreferrer">
          Order <span>→</span>
        </a>

        <button className="header-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <i />
          <i />
        </button>
      </div>

      <nav className="header-panel" aria-label="Mobile" hidden={!open}>
        {links.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            <small>0{i + 1}</small>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
