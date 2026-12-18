'use client'

import { site, links, whatsapp } from '@/data/site'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Gopuram from './Gopuram'
import Title from './Title'
import './Footer.css'

// One string of a thoranam: marigolds with a mango leaf at the end
function Drop({ i }) {
  const balls = i % 2 ? [22, 50, 78] : [22, 50, 78, 106]
  const end = balls.at(-1) + 12
  return (
    <svg className="drop" viewBox={`0 0 40 ${end + 46}`} style={{ '--i': i }}>
      <line x1="20" y1="0" x2="20" y2={end} stroke="#d6a64e" strokeWidth="1.5" />
      {balls.map((y, n) => (
        <circle key={y} cx="20" cy={y} r="10" fill={n % 2 ? '#ffb000' : '#f06a00'} stroke={n % 2 ? '#ffb000' : '#f06a00'} strokeWidth="5" strokeDasharray="2.5 2" />
      ))}
      <path d={`M20 ${end} C32 ${end + 14} 27 ${end + 34} 20 ${end + 46} C13 ${end + 34} 8 ${end + 14} 20 ${end}Z`} fill="#3d7a32" />
    </svg>
  )
}

// The end of the page: a thank-you with folded hands, then the shop details
export default function Footer() {
  const { t } = useLang()
  const f = text.footer

  return (
    <footer id="footer" className="footer">
      <div className="thoranam" aria-hidden="true">
        {Array.from({ length: 19 }, (_, i) => (
          <Drop key={i} i={i} />
        ))}
      </div>

      <div className="footer-plate">
        <i className="temple-wall footer-wall" aria-hidden="true" />

        <div className="footer-top">
          <div className="footer-thanks">
            <p className="eyebrow">{t(f.hello)}</p>
            <Title className="footer-title" text={f.title} />
            <p className="footer-line">{t(f.line)}</p>
            <p className="footer-sign">
              {t(f.love)},
              <br />
              <b>
                {t(site.name)}, {t(site.town)}
              </b>
            </p>
            <a className="btn btn-dark" href={whatsapp(t(text.hero.hello))} target="_blank" rel="noreferrer">
              {t(f.order)} <span>→</span>
            </a>
          </div>

          <figure className="footer-photo">
            <Gopuram className="footer-gopuram" />
            <div className="footer-arch">
              <img src="/vanakkam.jpg" alt={t(f.photo)} loading="lazy" />
            </div>
          </figure>
        </div>

        <div className="footer-grid">
          <div>
            <h4>{t(f.explore)}</h4>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {t(l.label)}
              </a>
            ))}
          </div>
          <div>
            <h4>{t(f.shop)}</h4>
            <a href={site.mapLink} target="_blank" rel="noreferrer">
              {t(site.address)}
            </a>
          </div>
          <div>
            <h4>{t(f.open)}</h4>
            {t(site.hours).map(([days, time]) => (
              <p key={days}>
                {days}
                <br />
                {time}
              </p>
            ))}
          </div>
          <div>
            <h4>{t(f.contact)}</h4>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <p className="footer-base">
          <span>
            © {t(site.name)}, {t(site.town)}
          </span>
          <span className="footer-maker">
            <span className="footer-credit" lang="en">
              Created by <b>VYDRAN</b>
            </span>
            {/* a small lock that opens the owner's admin page */}
            <a className="footer-admin" href="/admin/" aria-label={t(text.footer.admin)} title={t(text.footer.admin)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </a>
          </span>
        </p>
      </div>
    </footer>
  )
}
