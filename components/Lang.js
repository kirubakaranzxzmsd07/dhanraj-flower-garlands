'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { ScrollTrigger } from '@/lib/gsap'

const LangContext = createContext(null)

// Some browsers block storage, so these never throw
function load() {
  try {
    return localStorage.getItem('lang')
  } catch {
    return null
  }
}
function save(lang) {
  try {
    localStorage.setItem('lang', lang)
  } catch {}
}

// Tamil first. A visitor who picks English gets English next time too.
export function LangProvider({ children }) {
  const [lang, setLang] = useState('ta')

  useEffect(() => {
    if (load() === 'en') setLang('en')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    save(lang)
    // the text changed size, so scroll positions are measured again
    const id = setTimeout(() => ScrollTrigger.refresh(), 150)
    return () => clearTimeout(id)
  }, [lang])

  // t({ ta: '...', en: '...' }) gives the text in the chosen language
  const t = (text) => text[lang]

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
