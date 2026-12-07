import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from '../components/Projects'

describe('Projects component', () => {
  it('renders all 11 public GitHub projects by default', () => {
    render(<Projects />)

    expect(screen.getByRole('tab', { name: /All Projects \(11\)/i })).toBeInTheDocument()
    expect(screen.getByText('E-Commerce Web Application')).toBeInTheDocument()
    expect(screen.getByText('HireFlow Applicant Portal')).toBeInTheDocument()
    expect(screen.getByText('Kids Interactive Learning App')).toBeInTheDocument()
  })

  it('filters projects when a category tab is selected', () => {
    render(<Projects />)

    const dotnetTab = screen.getByRole('tab', { name: /Full Stack \.NET Developer \(3\)/i })
    fireEvent.click(dotnetTab)

    expect(dotnetTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('E-Commerce Web Application')).toBeInTheDocument()
    expect(screen.getByText('HireFlow Applicant Portal')).toBeInTheDocument()
    expect(screen.getByText('CRN Product API')).toBeInTheDocument()
    expect(screen.queryByText('Simon Memory Game')).not.toBeInTheDocument()
  })
})
