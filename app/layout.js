import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-serif-tamil'
import 'lenis/dist/lenis.css'
import './globals.css'
import { site } from '@/data/site'

export const metadata = {
  title: `${site.name} · ${site.tagline}`,
  description: 'Wedding, temple and welcome garlands of jasmine, rose and marigold, tied by hand. Order on WhatsApp.',
}

export const viewport = { themeColor: '#140a0b' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
