import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('IntersectionObserver' in window)) return

    const els = Array.prototype.slice.call(
      document.querySelectorAll('[data-reveal], [data-scroll]')
    )
    if (!els.length) return

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delayMs = e.target.getAttribute('data-delay')
            const delayCss = e.target.getAttribute('data-scroll-delay')
            const delay = delayCss || (delayMs ? delayMs + 'ms' : '')
            if (delay) e.target.style.transitionDelay = delay

            if (e.target.hasAttribute('data-scroll')) e.target.classList.add('scrolled')
            if (e.target.hasAttribute('data-reveal')) e.target.classList.add('isRevealed')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    els.forEach((el) => obs.observe(el))

    let raf = 0
    const speedEls = Array.prototype.slice.call(document.querySelectorAll('[data-scroll-speed]'))

    function updateScrollMotion() {
      raf = 0
      if (reduceMotion) return
      const viewport = window.innerHeight || 1
      speedEls.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const t = (center - viewport / 2) / viewport
        const speed = parseFloat(el.getAttribute('data-scroll-speed')) || 0
        const y = Math.max(-28, Math.min(28, t * speed * 42))
        el.style.setProperty('--scrollMotionY', y.toFixed(1) + 'px')
      })
    }

    function onScroll() {
      if (raf) return
      raf = window.requestAnimationFrame(updateScrollMotion)
    }

    if (speedEls.length) {
      updateScrollMotion()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll)
    }

    return () => {
      obs.disconnect()
      if (raf) window.cancelAnimationFrame(raf)
      if (speedEls.length) {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }
  }, [])
}
