'use client'

import { useEffect, useRef } from 'react'
import { gsap, SplitText } from '@/lib/gsap'

// A big heading. Letters rise in when it comes into view,
// and bloom (soften and turn gold) under the cursor.
export default function Title({ as: Tag = 'h2', className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const split = SplitText.create(el, { type: 'words,chars', mask: 'words', wordsClass: 'word', charsClass: 'char' })
      gsap.from(split.chars, {
        yPercent: 110,
        rotate: 8,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.025,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })

      if (!matchMedia('(hover: hover)').matches) return
      const bloom = (e) => {
        split.chars.forEach((c) => {
          const r = c.getBoundingClientRect()
          const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
          c.style.setProperty('--bloom', Math.max(0, 1 - d / 150).toFixed(2))
        })
      }
      const reset = () => split.chars.forEach((c) => c.style.setProperty('--bloom', 0))
      el.addEventListener('pointermove', bloom)
      el.addEventListener('pointerleave', reset)
      return () => {
        el.removeEventListener('pointermove', bloom)
        el.removeEventListener('pointerleave', reset)
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <Tag ref={ref} className={`title ${className}`}>
      {children}
    </Tag>
  )
}
