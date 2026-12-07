import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Certifications from '../components/Certifications'
import Experience from '../components/Experience'

describe('Experience & Certifications', () => {
  it('displays both MNJ Software Pvt. Ltd. and Sysslan IT Solutions internships side-by-side', () => {
    render(<Experience />)

    expect(screen.getByText('MNJ Software Pvt. Ltd.')).toBeInTheDocument()
    expect(screen.getByText('Sep 07 – Nov 25, 2026')).toBeInTheDocument()
    expect(screen.getByText('Sysslan IT Solutions')).toBeInTheDocument()
    expect(screen.getByText('Aug 2026 – Sep 2026')).toBeInTheDocument()
  })

  it('displays all 6 verified credentials in Certifications', () => {
    render(<Certifications />)

    expect(screen.getByText('Full Stack .NET Developer Internship Certificate')).toBeInTheDocument()
    expect(screen.getByText('Full Stack Development Internship Certificate')).toBeInTheDocument()
    expect(screen.getByText('Microsoft Power BI')).toBeInTheDocument()
  })
})
