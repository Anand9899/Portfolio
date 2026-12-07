import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Reveal from '../components/Reveal'
import { heroStepStyle, staggerStyle } from '../utils/motion'

describe('Reveal & motion helpers', () => {
  const originalIO = window.IntersectionObserver
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    window.IntersectionObserver = originalIO
    window.matchMedia = originalMatchMedia
  })

  it('reveals immediately when IntersectionObserver is unavailable', () => {
    window.IntersectionObserver = undefined as unknown as typeof IntersectionObserver

    const { container } = render(
      <Reveal variant="fade-left" delayMs={100}>
        <span>Visible Fallback</span>
      </Reveal>
    )

    expect(screen.getByText('Visible Fallback')).toBeInTheDocument()
    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper).toHaveClass('reveal-block', 'reveal-fade-left', 'is-visible')
    expect(wrapper.style.transitionDelay).toBe('100ms')
  })

  it('waits for intersection and disconnects observer after becoming visible', () => {
    let observerCallback: IntersectionObserverCallback | undefined
    const observe = vi.fn()
    const disconnect = vi.fn()

    class MockIntersectionObserver {
      readonly root = null
      readonly rootMargin = '0px'
      readonly scrollMargin = '0px'
      readonly thresholds = [0.08]
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb
      }
      observe = observe
      unobserve = vi.fn()
      disconnect = disconnect
      takeRecords = () => []
    }

    window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver

    const { container } = render(
      <Reveal variant="zoom-in">
        <span>Scroll Item</span>
      </Reveal>
    )

    const wrapper = container.firstElementChild as HTMLElement
    expect(observe).toHaveBeenCalledWith(wrapper)
    expect(wrapper).toHaveClass('reveal-zoom-in')
    expect(wrapper).not.toHaveClass('is-visible')

    act(() => {
      observerCallback?.(
        [{ isIntersecting: true, target: wrapper } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    })

    expect(wrapper).toHaveClass('is-visible')
    expect(disconnect).toHaveBeenCalled()
  })

  it('reveals immediately when user prefers reduced motion', () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia
    window.IntersectionObserver = vi.fn() as unknown as typeof IntersectionObserver

    const { container } = render(
      <Reveal>
        <span>Reduced Motion</span>
      </Reveal>
    )

    expect(container.firstElementChild).toHaveClass('is-visible')
  })

  it('caps stagger delays cleanly and generates hero step custom properties', () => {
    expect(staggerStyle(2)).toEqual({ '--stagger-index': 2 })
    expect(staggerStyle(25, 8)).toEqual({ '--stagger-index': 8 })
    expect(heroStepStyle(4)).toEqual({ '--hero-step': 4 })
  })
})
