import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import CodeShowcase from '../components/CodeShowcase'
import ErrorBoundary from '../components/ErrorBoundary'

describe('CodeShowcase & ErrorBoundary', () => {
  it('switches code tabs and copies active snippet to clipboard', async () => {
    const onNotify = vi.fn()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })

    render(<CodeShowcase onNotify={onNotify} />)

    fireEvent.click(screen.getByRole('tab', { name: /AppDbContext\.cs/i }))
    expect(screen.getByText(/OnModelCreating/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Copy Data\/AppDbContext\.cs code/i }))

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1)
      expect(onNotify).toHaveBeenCalledWith('✓ Copied Data/AppDbContext.cs')
    })
  })

  it('catches child errors in ErrorBoundary and recovers cleanly', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    let shouldThrow = true

    function BuggyWidget() {
      if (shouldThrow) throw new Error('Simulated failure')
      return <div>Recovered Content</div>
    }

    render(
      <ErrorBoundary>
        <BuggyWidget />
      </ErrorBoundary>
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    shouldThrow = false
    fireEvent.click(screen.getByRole('button', { name: 'Retry Section' }))
    expect(screen.getByText('Recovered Content')).toBeInTheDocument()

    consoleErrorSpy.mockRestore()
  })
})
