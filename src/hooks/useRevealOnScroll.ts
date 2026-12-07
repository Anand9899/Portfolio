import { useEffect, useRef, useState } from 'react'

interface UseRevealOptions {
  threshold?: number
  rootMargin?: string
}

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined') return true
  if (typeof window.IntersectionObserver !== 'function') return true
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
  return false
}

/**
 * Observes when an element enters the viewport and triggers a one-time visible flag
 * for smooth CSS scroll animations, gracefully degrading when reduced motion or
 * headless environments omit IntersectionObserver.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.08,
  rootMargin = '0px 0px -36px 0px',
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState<boolean>(shouldRevealImmediately)

  useEffect(() => {
    if (isVisible) return
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible, threshold, rootMargin])

  return { ref, isVisible }
}
