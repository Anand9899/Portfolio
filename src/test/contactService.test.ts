import { describe, expect, it, vi } from 'vitest'
import { submitContactMessage, validateContactForm } from '../services/contactService'

describe('contactService', () => {
  it('validates required fields and email format', () => {
    expect(
      validateContactForm({ name: '', email: 'a@b.com', subject: '', message: 'Hi' })
    ).toBe('Please fill in all required fields.')

    expect(
      validateContactForm({ name: 'Anand', email: 'not-an-email', subject: '', message: 'Hi' })
    ).toBe('Please enter a valid email address.')

    expect(
      validateContactForm({ name: 'Anand', email: 'anand@example.com', subject: 'Role', message: 'Hello' })
    ).toBeNull()
  })

  it('submits sanitized payload and returns success on Web3Forms ok', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      json: async () => ({ success: true }),
    }) as unknown as typeof fetch

    const result = await submitContactMessage(
      {
        name: '  Recruiter  ',
        email: 'recruiter@company.com',
        subject: ' .NET Role ',
        message: ' We would like to connect. ',
      },
      mockFetch
    )

    expect(result.success).toBe(true)
    expect(result.toastMessage).toBe('Message sent successfully!!')
    expect(mockFetch).toHaveBeenCalledTimes(1)

    const [, options] = (mockFetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0]
    const body = JSON.parse(options.body as string) as Record<string, string>
    expect(body.name).toBe('Recruiter')
    expect(body.subject).toBe('Portfolio Contact: .NET Role')
    expect(body.message).toBe('We would like to connect.')
  })

  it('handles invalid access key API responses gracefully', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      json: async () => ({ success: false, message: 'Invalid Access Key provided' }),
    }) as unknown as typeof fetch

    const result = await submitContactMessage(
      { name: 'Test', email: 'test@example.com', subject: '', message: 'Hello' },
      mockFetch
    )

    expect(result.success).toBe(false)
    expect(result.errorMessage).toContain('Web3Forms Access Key')
  })

  it('handles network failures without throwing', async () => {
    const mockFetch = vi.fn().mockRejectedValue(new Error('Network down')) as unknown as typeof fetch

    const result = await submitContactMessage(
      { name: 'Test', email: 'test@example.com', subject: '', message: 'Hello' },
      mockFetch
    )

    expect(result.success).toBe(false)
    expect(result.errorMessage).toContain('Network error')
  })
})
