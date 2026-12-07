import type { CSSProperties, ReactNode } from 'react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in'

interface RevealProps {
  children: ReactNode
  variant?: RevealVariant
  delayMs?: number
  className?: string
}

/**
 * Scroll-reveal wrapper that smoothly animates child content once it enters the viewport.
 */
function Reveal({ children, variant = 'fade-up', delayMs = 0, className = '' }: RevealProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>()

  const style: CSSProperties | undefined =
    delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal-block reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

export default Reveal
