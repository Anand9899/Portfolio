import { SITE_CONFIG } from '../config/siteConfig'
import type { ContactFormData, ContactSubmissionResult } from '../types/portfolio'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates required contact form fields and email syntax.
 */
export function validateContactForm(data: ContactFormData): string | null {
  if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
    return 'Please fill in all required fields.'
  }
  if (!EMAIL_PATTERN.test(data.email.trim())) {
    return 'Please enter a valid email address.'
  }
  return null
}

/**
 * Submits a portfolio contact inquiry through the Web3Forms REST API.
 */
export async function submitContactMessage(
  data: ContactFormData,
  fetchFn: typeof fetch = fetch
): Promise<ContactSubmissionResult> {
  const validationError = validateContactForm(data)
  if (validationError) {
    return {
      success: false,
      errorMessage: validationError,
      toastMessage: validationError,
    }
  }

  const trimmedName = data.name.trim()
  const trimmedSubject = data.subject.trim()
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || SITE_CONFIG.web3FormsFallbackKey

  try {
    const response = await fetchFn(SITE_CONFIG.web3FormsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: trimmedName,
        email: data.email.trim(),
        subject: trimmedSubject
          ? `Portfolio Contact: ${trimmedSubject}`
          : `Portfolio Contact from ${trimmedName}`,
        message: data.message.trim(),
        from_name: trimmedName,
      }),
    })

    const result = (await response.json()) as { success?: boolean; message?: string }

    if (result.success) {
      return {
        success: true,
        toastMessage: 'Message sent successfully!!',
      }
    }

    const msg = result.message ?? ''
    const friendlyError =
      msg.includes('Access Key') || msg.includes('Invalid')
        ? 'Please configure your Web3Forms Access Key to receive emails directly.'
        : msg || 'Failed to send message. Please try again.'

    return {
      success: false,
      errorMessage: friendlyError,
      toastMessage: 'Could not send message. Please check error.',
    }
  } catch {
    return {
      success: false,
      errorMessage: 'Network error occurred while sending message. Please try again.',
      toastMessage: 'Network error while sending message.',
    }
  }
}
