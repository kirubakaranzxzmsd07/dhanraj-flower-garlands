'use client'

import { useEffect, useRef } from 'react'
import { gsap, SplitText } from '@/lib/gsap'
import { useLang } from './Lang'

// A big heading: text = { ta: [plain, coloured], en: [plain, coloured] }.
// Letters (whole words in Tamil) rise in when it comes into view,
// and bloom (soften and turn gold) under the cursor.
export default function Title({ as: Tag = 'h2', className = '', text }) {
  const { lang, t } = useLang()
  const [plain, coloured] = t(text)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // Tamil letters join with their vowel signs, so Tamil is split by words
      const split = SplitText.create(el, {
        type: lang === 'ta' ? 'words' : 'words,chars',
        mask: 'words',
        wordsClass: 'word',
        charsClass: 'char',
      })
      const parts = lang === 'ta' ? split.words : split.chars
      gsap.from(parts, {
        yPercent: 110,
        rotate: 8,
        duration: 1.1,
        ease: 'expo.out',
        stagger: lang === 'ta' ? 0.08 : 0.025,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })

      if (!matchMedia('(hover: hover)').matches) return
      const bloom = (e) => {
        parts.forEach((c) => {
          const r = c.getBoundingClientRect()
          const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
          c.style.setProperty('--bloom', Math.max(0, 1 - d / 150).toFixed(2))
        })
      }
      const reset = () => parts.forEach((c) => c.style.setProperty('--bloom', 0))
      el.addEventListener('pointermove', bloom)
      el.addEventListener('pointerleave', reset)
      return () => {
        el.removeEventListener('pointermove', bloom)
        el.removeEventListener('pointerleave', reset)
      }
    })
    return () => ctx.revert()
  }, [lang])

  // key={lang} gives a fresh heading for each language, so the split starts clean
  return (
    <Tag key={lang} ref={ref} className={`title ${className}`}>
      {plain} <em>{coloured}</em>
    </Tag>
  )
}
