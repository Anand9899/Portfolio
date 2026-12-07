import { useState, type FormEvent } from 'react'
import { SITE_CONFIG } from '../config/siteConfig'
import { submitContactMessage } from '../services/contactService'
import type { ContactFormData } from '../types/portfolio'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

interface ContactProps {
  onCopyEmail: () => void
  showToast: (msg: string) => void
}

const INITIAL_FORM_STATE: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

/**
 * Contact section featuring direct communication channels and a Web3Forms-backed email form.
 */
function Contact({ onCopyEmail, showToast }: ContactProps) {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_STATE)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    const result = await submitContactMessage(formData)
    showToast(result.toastMessage)

    if (result.success) {
      setSubmitted(true)
      setFormData(INITIAL_FORM_STATE)
    } else {
      setErrorMessage(result.errorMessage ?? 'Could not send message.')
    }
    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="section-wrapper contact-section">
      <SectionHeader
        index="07"
        tag="GET IN TOUCH"
        title={<span>Contact</span>}
        subtitle="Passionate about building scalable and impactful solutions as a .NET Full Stack Developer in a collaborative, growth-oriented environment. Open to opportunities across India and remote, with a willingness to relocate for the right opportunity."
      />

      <div className="contact-layout-grid">
        <Reveal variant="fade-left" delayMs={60}>
          <div className="contact-info-panel">
          <div className="availability-card">
            <div className="avail-status">
              <span className="avail-pulse" aria-hidden="true"></span>
              <span className="avail-title">Open for Opportunities</span>
            </div>
            <p className="avail-desc">
              Final-year MCA student (Expected 2027) with hands-on experience in .NET Full Stack Development. Ready for
              full-time developer roles, internships, and collaborative software projects.
            </p>
          </div>

          <div className="contact-channels">
            <div className="channel-card">
              <div className="channel-icon" aria-hidden="true">
                📱
              </div>
              <div className="channel-details">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="channel-label">Mobile &amp; WhatsApp</span>
                  <span className="whatsapp-live-dot" title="Available for Calls & WhatsApp"></span>
                </div>
                <a href={SITE_CONFIG.phoneHref} className="channel-value">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="channel-actions">
                <a href={SITE_CONFIG.phoneHref} className="channel-action-btn" title="Direct Call on Phone">
                  Call
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-action-btn"
                  title="Chat directly on WhatsApp"
                >
                  Chat Now
                </a>
              </div>
            </div>

            <div className="channel-card">
              <div className="channel-icon" aria-hidden="true">
                📧
              </div>
              <div className="channel-details">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="channel-label">Email ID</span>
                  <span className="whatsapp-live-dot" title="Actively responding"></span>
                </div>
                <a href={SITE_CONFIG.emailHref} className="channel-value">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <button
                type="button"
                onClick={onCopyEmail}
                className="channel-action-btn"
                title="Copy email address"
              >
                Copy
              </button>
            </div>

            <div className="channel-card">
              <div className="channel-icon" aria-hidden="true">
                📍
              </div>
              <div className="channel-details">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="channel-label">Current Location</span>
                  <span className="whatsapp-live-dot" title={`Active in ${SITE_CONFIG.locationShort}`}></span>
                </div>
                <span className="channel-value">{SITE_CONFIG.locationFull}</span>
              </div>
              <span
                className="channel-location-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <span className="whatsapp-live-dot" style={{ width: '6px', height: '6px' }}></span>
                <span>Active</span>
              </span>
            </div>
          </div>
          </div>
        </Reveal>

        <Reveal variant="fade-right" delayMs={120}>
          <div className="contact-form-panel">
          <div className="form-card">
            <h3 className="form-title">Send a Direct Message</h3>
            <p className="form-subtitle">
              Feel free to reach out regarding job openings, freelance inquiries, or .NET Full Stack Development
              discussions.
            </p>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email *</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Enter Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Enter A Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span>Sending...</span>
                    <span className="btn-spinner" aria-hidden="true"></span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>

              {submitted && <div className="form-success-banner">✓ Message sent successfully!!</div>}
              {errorMessage && <div className="form-error-banner">⚠️ {errorMessage}</div>}
            </form>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
