import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from '../components/Hero'

describe('Hero component', () => {
  it('links Download Resume directly to the latest PDF asset', () => {
    render(<Hero />)

    const downloadLink = screen.getByRole('link', { name: /Download Resume/i })
    expect(downloadLink).toHaveAttribute('download', 'Anand Kumar Mishra.pdf')
    expect(downloadLink.getAttribute('href')).toContain('Anand%20Kumar%20Mishra.pdf')
    expect(downloadLink).not.toHaveAttribute('target')
  })

  it('switches interactive terminal between C# and JSON formats', () => {
    render(<Hero />)

    expect(screen.getByText('ProfileController')).toBeInTheDocument()

    const jsonTab = screen.getByRole('tab', { name: 'JSON' })
    fireEvent.click(jsonTab)

    expect(jsonTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('"designation"')).toBeInTheDocument()
  })
})
