'use client'

import { site, whatsapp } from '@/data/site'
import { garlands, occasions } from '@/data/garlands'
import { text } from '@/data/text'
import { useLang } from './Lang'
import Title from './Title'
import './Order.css'

// The form writes a WhatsApp message for the customer. No server needed.
export default function Order() {
  const { t } = useLang()
  const o = text.order

  function send(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const lines = t(o.message)(f, t(site.name))
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank')
  }

  return (
    <section id="order" className="order">
      <div className="order-info">
        <p className="eyebrow">{t(o.eyebrow)}</p>
        <Title text={o.title} />
        <p className="order-text">{t(o.text)}</p>

        <dl className="order-contact">
          <div>
            <dt>{t(o.call)}</dt>
            <dd>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt>{t(o.shop)}</dt>
            <dd>
              <a href={site.mapLink} target="_blank" rel="noreferrer">
                {t(site.address).join(', ')}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t(o.open)}</dt>
            <dd>
              {t(site.hours).map(([days, time]) => (
                <span key={days}>
                  {days} · {time}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <form className="order-form" onSubmit={send}>
        <label>
          {t(o.name)}
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          {t(o.occasion)}
          <select name="occasion">
            {occasions.map((item) => (
              <option key={item.word}>{t(item.name)}</option>
            ))}
            <option>{t(o.other)}</option>
          </select>
        </label>
        <label>
          {t(o.garland)}
          <select name="garland">
            {garlands.map((g) => (
              <option key={g.id}>{t(g.name)}</option>
            ))}
            <option>{t(o.notSure)}</option>
          </select>
        </label>
        <label>
          {t(o.qty)}
          <input name="qty" type="number" min="1" defaultValue="1" />
        </label>
        <label className="order-wide">
          {t(o.date)}
          <input name="date" type="date" required />
        </label>
        <label className="order-wide">
          {t(o.notes)}
          <textarea name="notes" rows="3" placeholder={t(o.notesHint)} />
        </label>
        <button className="btn btn-gold order-wide">
          {t(o.send)} <span>→</span>
        </button>
      </form>
    </section>
  )
}
