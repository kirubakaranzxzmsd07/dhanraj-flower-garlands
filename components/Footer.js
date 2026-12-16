import { site, links, whatsapp } from '@/data/site'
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

export default function Footer() {
  return (
    <footer className="footer">
      <div className="thoranam" aria-hidden="true">
        {Array.from({ length: 19 }, (_, i) => (
          <Drop key={i} i={i} />
        ))}
      </div>

      <div className="footer-plate">
        <div className="footer-top">
          <Title className="footer-title">
            Every flower,
            <br />
            tied <em>by hand.</em>
          </Title>
          <a className="btn btn-dark" href={whatsapp('Hi! I would like to order a garland.')} target="_blank" rel="noreferrer">
            Order on WhatsApp <span>→</span>
          </a>
        </div>

        <div className="footer-grid">
          <div>
            <h4>Explore</h4>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Shop</h4>
            <a href={site.mapLink} target="_blank" rel="noreferrer">
              {site.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
          </div>
          <div>
            <h4>Open</h4>
            {site.hours.map(([days, time]) => (
              <p key={days}>
                {days} · {time}
              </p>
            ))}
          </div>
          <div>
            <h4>Say hello</h4>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <p className="footer-base">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span lang="ta">{site.tamil}</span>
        </p>
      </div>
    </footer>
  )
}
