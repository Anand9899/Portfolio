import { useEffect, useState } from 'react'

/**
 * Tracks whether the viewport has scrolled past the sticky threshold and returns
 * a clamped reading progress percentage throttled via requestAnimationFrame.
 */
export function useScrollProgress(thresholdPx: number = 30) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let rafId: number | null = null

    const computeScroll = () => {
      rafId = null
      setScrolled(window.scrollY > thresholdPx)

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100
        setScrollProgress(Math.min(100, Math.max(0, progress)))
      } else {
        setScrollProgress(0)
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeScroll)
      }
    }

    computeScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [thresholdPx])

  return { scrolled, scrollProgress }
}
