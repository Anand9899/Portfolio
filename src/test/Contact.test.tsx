import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Contact from '../components/Contact'

describe('Contact component', () => {
  it('triggers email copy handler on Copy button click', () => {
    const onCopyEmail = vi.fn()
    const showToast = vi.fn()
    render(<Contact onCopyEmail={onCopyEmail} showToast={showToast} />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy' }))
    expect(onCopyEmail).toHaveBeenCalledTimes(1)
  })

  it('shows validation error when submitting empty form', async () => {
    const onCopyEmail = vi.fn()
    const showToast = vi.fn()
    render(<Contact onCopyEmail={onCopyEmail} showToast={showToast} />)

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(screen.getByText(/Please fill in all required fields\./i)).toBeInTheDocument()
    })
    expect(showToast).toHaveBeenCalledWith('Please fill in all required fields.')
  })

  it('submits valid inquiry and resets fields on Web3Forms success', async () => {
    const onCopyEmail = vi.fn()
    const showToast = vi.fn()
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ json: async () => ({ success: true }) } as Response)

    render(<Contact onCopyEmail={onCopyEmail} showToast={showToast} />)

    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Anand Test' } })
    fireEvent.change(screen.getByLabelText(/Your Email/i), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Great work!' } })
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    await waitFor(() => {
      expect(screen.getByText(/Message sent successfully!!/i)).toBeInTheDocument()
    })
    expect((screen.getByLabelText(/Your Name/i) as HTMLInputElement).value).toBe('')

    fetchSpy.mockRestore()
  })
})
