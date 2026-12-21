import { site } from '@/data/site'

export const dynamic = 'force-static' // made once at build time

// Makes robots.txt: search engines may read every page except the admin page
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
