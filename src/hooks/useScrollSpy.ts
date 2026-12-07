import { useEffect, useState } from 'react'
import type { SectionId } from '../types/portfolio'

/**
 * Tracks the currently visible page section using IntersectionObserver when available,
 * falling back cleanly to throttled scroll inspection in constrained environments.
 */
export function useScrollSpy(
  sectionIds: readonly SectionId[],
  defaultSection: SectionId = 'home'
): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    if (typeof window.IntersectionObserver === 'function') {
      const ratios = new Map<SectionId, number>()
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            ratios.set(entry.target.id as SectionId, entry.isIntersecting ? entry.intersectionRatio : 0)
          }
          let bestId: SectionId | null = null
          let bestRatio = 0
          for (const id of sectionIds) {
            const ratio = ratios.get(id) ?? 0
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestId = id
            }
          }
          if (bestId) {
            setActiveSection(bestId)
          }
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      )

      for (const el of elements) {
        observer.observe(el)
      }
      return () => observer.disconnect()
    }

    let rafId: number | null = null
    const updateOnScroll = () => {
      rafId = null
      const scrollPosition = window.scrollY + 180
      for (const el of elements) {
        if (scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(el.id as SectionId)
          break
        }
      }
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [sectionIds])

  return activeSection
}
