import type { CSSProperties } from 'react'

/** Generates a CSS custom-property delay style capped so large grids reveal briskly. */
export function staggerStyle(index: number, maxSteps: number = 8): CSSProperties {
  return {
    '--stagger-index': Math.min(index, maxSteps),
  } as CSSProperties
}

/** Generates a CSS custom-property delay style for hero entrance elements. */
export function heroStepStyle(step: number): CSSProperties {
  return {
    '--hero-step': step,
  } as CSSProperties
}
