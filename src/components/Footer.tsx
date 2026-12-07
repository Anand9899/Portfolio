import { SITE_CONFIG } from '../config/siteConfig'
import { NAV_LINKS } from '../data/navigation'
import { GitHubIcon, WhatsAppIcon } from './Icons'

/**
 * Portfolio footer with direct contact channels, social profiles, internal navigation,
 * featured repositories, and smooth back-to-top trigger.
 */
function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-brand-col">
          <div className="footer-logo">
            <span className="logo-name">
              {SITE_CONFIG.shortBrand}
              <span>.</span>
            </span>
          </div>

          <p className="footer-bio">
            <strong>{SITE_CONFIG.fullName}</strong> | {SITE_CONFIG.roleTitle} &amp; Final-Year MCA Student (Expected 2027) at
            Mangalayatan University, Aligarh. Based in {SITE_CONFIG.locationShort}.
          </p>

          <div className="footer-contact-direct">
            <a href={SITE_CONFIG.phoneHref} style={{ color: 'inherit', textDecoration: 'none' }}>
              📞 {SITE_CONFIG.phoneDisplay}
            </a>
            <a href={SITE_CONFIG.emailHref} style={{ color: 'inherit', textDecoration: 'none' }}>
              📧 {SITE_CONFIG.email}
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
              title={`Instagram: ${SITE_CONFIG.instagramHandle}`}
            >
              📸 {SITE_CONFIG.instagramHandle}
            </a>
          </div>

          <div className="footer-social-row">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="social-icon-btn"
              title="GitHub Profile"
            >
              <GitHubIcon size={18} strokeWidth={2} />
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="social-icon-btn"
              title="LinkedIn Profile"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Profile"
              className="social-icon-btn instagram-footer-btn"
              title={`Instagram: ${SITE_CONFIG.instagramHandle}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="social-icon-btn whatsapp-footer-btn"
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon size={18} strokeWidth={2} />
            </a>

            <a
              href={SITE_CONFIG.emailHref}
              aria-label="Send Email"
              className="social-icon-btn"
              title="Send Email"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-heading">Navigation</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-heading">Projects &amp; Code</h4>
          <ul>
            <li>
              <a href="https://github.com/Anand9899/E-Commerce" target="_blank" rel="noreferrer">
                E-Commerce Web App (.NET 8) ↗
              </a>
            </li>
            <li>
              <a href="https://github.com/Anand9899/CRN.ProductAPI" target="_blank" rel="noreferrer">
                CRN Product API (.NET 8) ↗
              </a>
            </li>
            <li>
              <a href="https://github.com/Anand9899/EventFeedbackManagementSystem" target="_blank" rel="noreferrer">
                Event Feedback System ↗
              </a>
            </li>
            <li>
              <a href="https://github.com/Anand9899/Simon-Game" target="_blank" rel="noreferrer">
                Simon Game Repo ↗
              </a>
            </li>
            <li>
              <a href="https://github.com/Anand9899/E-Tutorial-" target="_blank" rel="noreferrer">
                E-Tutorial Portal Repo ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p className="copyright-text">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.
          </p>

          <button type="button" onClick={scrollToTop} className="back-to-top-btn" title="Back to top">
            <span>Back to Top</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
