'use client'

import { site, whatsapp } from '@/data/site'
import { garlands, occasions } from '@/data/garlands'
import Title from './Title'
import './Order.css'

// The form writes a WhatsApp message for the customer. No server needed.
export default function Order() {
  function send(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const lines = [
      `Hi ${site.name}! I'm ${f.name}.`,
      `Occasion: ${f.occasion}`,
      `Garland: ${f.garland} × ${f.qty}`,
      `Date: ${f.date}`,
      f.notes && `Notes: ${f.notes}`,
    ]
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank')
  }

  return (
    <section id="order" className="order">
      <div className="order-info">
        <p className="eyebrow">05 — Order</p>
        <Title>
          Let&apos;s make <em>yours</em>
        </Title>
        <p className="order-text">Fill this in and WhatsApp opens with your message ready to send. We reply with the price and timing.</p>

        <dl className="order-contact">
          <div>
            <dt>Call</dt>
            <dd>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Shop</dt>
            <dd>
              <a href={site.mapLink} target="_blank" rel="noreferrer">
                {site.address.join(', ')}
              </a>
            </dd>
          </div>
          <div>
            <dt>Open</dt>
            <dd>
              {site.hours.map(([days, time]) => (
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
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Occasion
          <select name="occasion">
            {occasions.map((o) => (
              <option key={o.name}>{o.name}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          Garland
          <select name="garland">
            {garlands.map((g) => (
              <option key={g.id}>{g.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          How many
          <input name="qty" type="number" min="1" defaultValue="1" />
        </label>
        <label className="order-wide">
          Date needed
          <input name="date" type="date" required />
        </label>
        <label className="order-wide">
          Anything else
          <textarea name="notes" rows="3" placeholder="Colours, length, venue, time…" />
        </label>
        <button className="btn btn-gold order-wide">
          Send on WhatsApp <span>→</span>
        </button>
      </form>
    </section>
  )
}
