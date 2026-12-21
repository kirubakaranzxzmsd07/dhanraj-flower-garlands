import { site } from '@/data/site'

export const dynamic = 'force-static' // made once at build time

// Makes sitemap.xml: the list of pages to give Google Search Console
export default function sitemap() {
  return [{ url: `${site.url}/`, lastModified: new Date() }]
}
