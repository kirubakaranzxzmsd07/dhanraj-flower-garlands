import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-serif-tamil'
import '@fontsource-variable/noto-sans-tamil'
import 'lenis/dist/lenis.css'
import './globals.css'

export const metadata = {
  title: 'தன்ராஜ் பூமாலைகள் · Dhanraj Flower Garlands, Srirangam',
  description:
    'ஸ்ரீரங்கத்தில் கையால் கட்டும் திருமண, கோயில், வரவேற்பு மாலைகள். Hand-tied wedding, temple and welcome garlands in Srirangam. Order on WhatsApp.',
}

export const viewport = { themeColor: '#140a0b' }

export default function RootLayout({ children }) {
  return (
    <html lang="ta">
      <body>{children}</body>
    </html>
  )
}
