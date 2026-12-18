'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { loadPhotos, photoUrl } from '@/lib/photos'
import { site } from '@/data/site'
import { text } from '@/data/text'
import { occasions } from '@/data/garlands'
import { LangProvider, useLang } from './Lang'
import Logo from './Logo'
import './Admin.css'

const a = text.admin

// The shop's own page for the "Our work" photos: sign in, then add, change or delete them.
export default function Admin() {
  return (
    <LangProvider>
      <Panel />
    </LangProvider>
  )
}

function Panel() {
  const { lang, setLang, t } = useLang()
  const [signedIn, setSignedIn] = useState(null) // null while checking
  const [photos, setPhotos] = useState(null)
  const [fresh, setFresh] = useState(0)

  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(Boolean(session)))
    return () => data.subscription.unsubscribe()
  }, [])

  const refresh = () => loadPhotos().then(setPhotos)

  useEffect(() => {
    if (signedIn) refresh()
  }, [signedIn])

  return (
    <main className="admin">
      <header className="admin-head">
        <a href="/" className="admin-brand">
          <Logo />
          {t(site.short)}
        </a>
        <button className="admin-link" onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}>
          {lang === 'ta' ? 'English' : 'தமிழ்'}
        </button>
        {signedIn && (
          <button className="admin-link" onClick={() => supabase.auth.signOut()}>
            {t(a.signOut)}
          </button>
        )}
      </header>

      {!supabase && <p>{t(a.setup)}</p>}
      {signedIn === false && <Login />}
      {signedIn && (
        <>
          <h1>{t(a.title)}</h1>
          <p className="admin-note">{t(a.note)}</p>
          {photos?.length === 0 && <p className="admin-note">{t(a.empty)}</p>}

          <div className="admin-grid">
            {/* after each new photo, a new key gives an empty card again */}
            <Photo
              key={fresh}
              onSaved={() => {
                setFresh(fresh + 1)
                refresh()
              }}
            />
            {photos?.map((p) => (
              <Photo key={p.id} photo={p} onSaved={refresh} />
            ))}
          </div>
        </>
      )}
    </main>
  )
}

function Login() {
  const { t } = useLang()
  const [wrong, setWrong] = useState(false)

  async function signIn(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    const { error } = await supabase.auth.signInWithPassword({ email: form.get('email'), password: form.get('password') })
    setWrong(Boolean(error))
  }

  return (
    <form className="admin-login" onSubmit={signIn}>
      <h1>{t(a.login)}</h1>
      <label>
        {t(a.email)}
        <input name="email" type="email" required autoComplete="username" />
      </label>
      <label>
        {t(a.password)}
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      {wrong && <p className="admin-error">{t(a.wrong)}</p>}
      <button className="btn btn-gold">
        {t(a.signIn)} <span>→</span>
      </button>
    </form>
  )
}

// One photo card. Without a photo it is the "new photo" card.
function Photo({ photo, onSaved }) {
  const { t } = useLang()
  const [values, setValues] = useState({
    title_ta: photo?.title_ta ?? '',
    title_en: photo?.title_en ?? '',
    tag_ta: photo?.tag_ta ?? '',
    tag_en: photo?.tag_en ?? '',
  })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(photo ? photoUrl(photo.path) : '')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  function pick(e) {
    const chosen = e.target.files[0]
    if (!chosen) return
    setFile(chosen)
    setPreview(URL.createObjectURL(chosen))
  }

  // one category fills the Tamil and English tag together
  function pickCategory(e) {
    const o = occasions.find((o) => o.name.ta === e.target.value)
    setValues({ ...values, tag_ta: o ? o.name.ta : '', tag_en: o ? o.name.en : '' })
  }

  // runs a change, then reloads the photos, or shows what went wrong
  async function run(change) {
    setBusy(true)
    setSaved(false)
    setError('')
    try {
      await change()
      onSaved()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  function save(e) {
    e.preventDefault()
    run(async () => {
      let path = photo?.path
      if (file) {
        path = `${Date.now()}.jpg`
        await must(supabase.storage.from('work').upload(path, await shrink(file)))
      }
      const row = { ...values, path }
      await must(photo ? supabase.from('work').update(row).eq('id', photo.id) : supabase.from('work').insert(row))
      // the old file is not needed once the new one is saved
      if (file && photo) await supabase.storage.from('work').remove([photo.path])
      setFile(null)
      setSaved(true)
    })
  }

  function remove() {
    if (!confirm(t(a.sure))) return
    run(async () => {
      await must(supabase.from('work').delete().eq('id', photo.id))
      await supabase.storage.from('work').remove([photo.path])
    })
  }

  return (
    <form className="admin-card" onSubmit={save}>
      <label className="admin-photo">
        {preview ? <img src={preview} alt="" /> : t(a.choose)}
        {preview && <b>{t(a.change)}</b>}
        <input type="file" accept="image/*" onChange={pick} required={!photo && !file} />
      </label>

      {a.boxes.map((box) => (
        <label key={box.name}>
          {t(box.label)}
          <input
            name={box.name}
            value={values[box.name]}
            onChange={(e) => setValues({ ...values, [box.name]: e.target.value })}
            placeholder={box.hint}
            required={box.name === 'title_ta'}
          />
        </label>
      ))}

      <label>
        {t(a.category)}
        <select value={values.tag_ta} onChange={pickCategory}>
          <option value="">—</option>
          {occasions.map((o) => (
            <option key={o.name.ta} value={o.name.ta}>
              {t(o.name)}
            </option>
          ))}
        </select>
      </label>

      <div className="admin-actions">
        <button className="btn btn-dark" disabled={busy}>
          {t(busy ? a.saving : a.save)} <span>→</span>
        </button>
        {photo && (
          <button type="button" className="admin-delete" onClick={remove} disabled={busy}>
            {t(a.remove)}
          </button>
        )}
      </div>
      {saved && <p className="admin-ok">{t(a.saved)}</p>}
      {error && (
        <p className="admin-error">
          {t(a.failed)} ({error})
        </p>
      )}
    </form>
  )
}

// Supabase gives back { error } instead of throwing, so throw it here
async function must(request) {
  const { error } = await request
  if (error) throw error
}

// Phone photos are big: make them at most 1200 px on the long side, as JPEG
async function shrink(file) {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, 1200 / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
}
