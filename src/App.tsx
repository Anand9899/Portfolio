import { useCallback } from 'react'
import './styles/tokens.css'
import './styles/navbar-hero.css'
import './styles/sections.css'
import './styles/projects-code.css'
import './styles/contact-footer.css'
import './styles/animations.css'
import './styles/responsive.css'
import { SITE_CONFIG } from './config/siteConfig'
import { SECTION_IDS } from './data/navigation'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { copyToClipboard } from './services/clipboardService'
import About from './components/About'
import Certifications from './components/Certifications'
import CodeShowcase from './components/CodeShowcase'
import Contact from './components/Contact'
import ErrorBoundary from './components/ErrorBoundary'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import { WhatsAppIcon } from './components/Icons'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

/**
 * Root portfolio container coordinating global theme persistence, section ScrollSpy,
 * clipboard helpers, error boundaries, and toast alerts.
 */
function App() {
  const { darkMode, toggleTheme } = useTheme()
  const activeSection = useScrollSpy(SECTION_IDS, 'home')
  const { toastMessage, showToast } = useToast()

  const handleCopyEmail = useCallback(async () => {
    const copied = await copyToClipboard(SITE_CONFIG.email)
    showToast(copied ? `✓ Email copied: ${SITE_CONFIG.email}` : `Email: ${SITE_CONFIG.email}`)
  }, [showToast])

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} activeSection={activeSection} />

      <ErrorBoundary>
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Certifications />
          <Projects />
          <CodeShowcase onNotify={showToast} />
          <Contact onCopyEmail={handleCopyEmail} showToast={showToast} />
        </main>
      </ErrorBoundary>

      <Footer />

      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="Chat with Anand on WhatsApp"
      >
        <span className="whatsapp-pulse" aria-hidden="true"></span>
        <WhatsAppIcon size={28} strokeWidth={2.2} />
        <span className="floating-tooltip">Chat on WhatsApp</span>
      </a>

      {toastMessage && (
        <div className="toast-container" role="status" aria-live="polite">
          <div className="toast-item">
            <span className="toast-icon" aria-hidden="true">⚡</span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
