// The real "Our work" photos, added on the admin page and kept in Supabase.
// Plain fetch here, so visitors don't download the Supabase library.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

// Without keys in .env.local the site shows the samples in data/work.js
export const hasPhotos = Boolean(url && key)

// All photos, newest first
export async function loadPhotos() {
  const res = await fetch(`${url}/rest/v1/work?select=*&order=created_at.desc`, { headers: { apikey: key } })
  if (!res.ok) throw new Error(res.statusText)
  return res.json()
}

export const photoUrl = (path) => `${url}/storage/v1/object/public/work/${path}`
