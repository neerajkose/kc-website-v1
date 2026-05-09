import { useEffect } from 'react'

export function useParallax(ref) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const el = ref && ref.current
    if (!el) return

    let raf = 0
    function onScroll() {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const viewport = window.innerHeight || 1
        const t = (center - viewport / 2) / viewport
        const y = Math.max(-24, Math.min(24, t * 24))
        el.style.setProperty('--parallaxY', y.toFixed(1) + 'px')
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [ref])
}

