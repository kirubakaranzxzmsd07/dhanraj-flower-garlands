import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-serif-tamil'
import '@fontsource-variable/noto-sans-tamil'
import 'lenis/dist/lenis.css'
import './globals.css'
import { site } from '@/data/site'

// What Google shows in search results, and WhatsApp shows when the link is shared
const title = 'Dhanraj Flower Garlands & Flower Decoration, Srirangam, Trichy | தன்ராஜ் பூமாலைகள்'
const description = `Dhanraj Flower Garlands, Srirangam, Trichy: wedding, engagement and temple garlands and flower decoration, tied fresh by hand. Order on WhatsApp ${site.phone}. ஸ்ரீரங்கத்தில் திருமண, கோவில் மாலைகள், மலர் அலங்காரம்.`

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: site.name.en, locale: 'ta_IN', type: 'website', images: ['/work/01.jpg'] },
}

export const viewport = { themeColor: '#140a0b' }

// Tells search engines this is a flower shop in Srirangam, and its other names
const shop = {
  '@context': 'https://schema.org',
  '@type': 'Florist',
  name: site.name.en,
  alternateName: [site.name.ta, 'Dhanraj Flower Decoration'],
  url: site.url,
  telephone: site.phone,
  image: `${site.url}/work/01.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Srirangam, Tiruchirappalli', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ta">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shop) }} />
      </body>
    </html>
  )
}
