import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/siteConfig'
import { HERO_ROLES } from '../data/hero'
import { heroStepStyle } from '../utils/motion'

/**
 * Landing Hero section displaying profile headline, rotating developer roles,
 * direct PDF resume download CTA, quick credentials, and an interactive C#/JSON preview.
 */
function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<'csharp' | 'json'>('csharp')

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)
    }, 3200)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="home" className="hero-section">
      <div className="ambient-glow glow-1" aria-hidden="true"></div>
      <div className="ambient-glow glow-2" aria-hidden="true"></div>

      <div className="hero-grid">
        <div className="hero-content">
          <div className="status-pill hero-animate" style={heroStepStyle(0)}>
            <span className="pulse-dot" aria-hidden="true"></span>
            <span className="status-text">Available for Full-time Roles &amp; Internships • India &amp; Remote</span>
          </div>

          <div className="hero-greeting hero-animate" style={heroStepStyle(1)}>
            <span className="greeting-line" aria-hidden="true"></span>
            <span>HELLO, I AM</span>
          </div>

          <h1 className="hero-title hero-animate" style={heroStepStyle(2)}>
            Anand Kumar
            <span className="gradient-text"> Mishra</span>
            <span className="dot-accent">.</span>
          </h1>

          <div className="role-slider-wrapper hero-animate" style={heroStepStyle(3)}>
            <span className="role-prefix">&gt; </span>
            <span key={HERO_ROLES[currentRoleIndex]} className="role-dynamic">
              {HERO_ROLES[currentRoleIndex]}
            </span>
          </div>

          <p className="hero-bio hero-animate" style={heroStepStyle(4)}>
            Final-year MCA student (Expected 2027) at <strong>Mangalayatan University, Aligarh</strong> specializing in{' '}
            <strong>.NET Full Stack Development</strong>. Skilled in{' '}
            <strong>ASP.NET Core, ASP.NET MVC 5, C#, Web API, SQL Server, MySQL, HTML, CSS, JavaScript, and Bootstrap</strong>.
            Passionate about engineering scalable, responsive, and user-friendly web applications using{' '}
            <strong>MVC Architecture, RESTful APIs, and CRUD operations</strong>.
          </p>

          <div className="hero-cta-group hero-animate" style={heroStepStyle(5)}>
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>

            <a
              href={`${import.meta.env.BASE_URL}${SITE_CONFIG.resumeAssetQuery}`}
              download={SITE_CONFIG.resumeFileName}
              className="btn-secondary"
              title="Download Anand Kumar Mishra Resume PDF"
            >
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-stats-row hero-animate" style={heroStepStyle(6)}>
            <div className="stat-card">
              <span className="stat-number">MCA '27</span>
              <span className="stat-label">Mangalayatan Univ</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">BCA '25</span>
              <span className="stat-label">MMHAPU Patna</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">5+</span>
              <span className="stat-label">Industry Certifications</span>
            </div>
          </div>
        </div>

        <div className="hero-terminal-wrapper hero-animate" style={heroStepStyle(3)}>
          <div className="code-terminal">
            <div className="terminal-header">
              <div className="terminal-dots" aria-hidden="true">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="terminal-title">
                <span className="terminal-file-icon" aria-hidden="true">⚡</span>
                <span>AnandMishra.cs</span>
              </div>
              <div className="terminal-tabs" role="tablist" aria-label="Profile format switcher">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'csharp'}
                  className={`tab-btn ${activeTab === 'csharp' ? 'active' : ''}`}
                  onClick={() => setActiveTab('csharp')}
                >
                  C#
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'json'}
                  className={`tab-btn ${activeTab === 'json' ? 'active' : ''}`}
                  onClick={() => setActiveTab('json')}
                >
                  JSON
                </button>
              </div>
            </div>

            <div className="terminal-body font-mono">
              {activeTab === 'csharp' ? (
                <div key="csharp" className="code-content panel-animate">
                  <div className="code-line"><span className="c-keyword">using</span> <span className="c-namespace">Microsoft.AspNetCore.Mvc</span>;</div>
                  <div className="code-line"><span className="c-keyword">using</span> <span className="c-namespace">Anand.Portfolio.Models</span>;</div>
                  <div className="code-line">&nbsp;</div>
                  <div className="code-line"><span className="c-attr">[ApiController]</span></div>
                  <div className="code-line"><span className="c-attr">[Route(</span><span className="c-str">"api/v1/developer"</span><span className="c-attr">)]</span></div>
                  <div className="code-line"><span className="c-keyword">public class</span> <span className="c-class">ProfileController</span> : <span className="c-class">ControllerBase</span></div>
                  <div className="code-line">{'{'}</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-attr">[HttpGet(</span><span className="c-str">"resume-details"</span><span className="c-attr">)]</span></div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-keyword">public</span> <span className="c-class">ActionResult</span>&lt;<span className="c-class">Candidate</span>&gt; <span className="c-method">GetDetails</span>()</div>
                  <div className="code-line">&nbsp;&nbsp;{'{'}</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-keyword">return</span> <span className="c-method">Ok</span>(<span className="c-keyword">new</span> <span className="c-class">Candidate</span></div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;{'{'}</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Name = <span className="c-str">"{SITE_CONFIG.fullName}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Role = <span className="c-str">"{SITE_CONFIG.roleTitle}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Phone = <span className="c-str">"{SITE_CONFIG.phoneDisplay}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Email = <span className="c-str">"{SITE_CONFIG.email}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Location = <span className="c-str">"{SITE_CONFIG.locationShort}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Education = <span className="c-str">"MCA (Mangalayatan University, 2027)"</span></div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;{'}'});</div>
                  <div className="code-line">&nbsp;&nbsp;{'}'}</div>
                  <div className="code-line">{'}'}</div>
                </div>
              ) : (
                <div key="json" className="code-content panel-animate">
                  <div className="code-line">{'{'}</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-prop">"name"</span>: <span className="c-str">"{SITE_CONFIG.fullName}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-prop">"designation"</span>: <span className="c-str">"{SITE_CONFIG.roleTitle}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-prop">"contact"</span>: {'{'}</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-prop">"phone"</span>: <span className="c-str">"+91-9576989908"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-prop">"email"</span>: <span className="c-str">"{SITE_CONFIG.email}"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-prop">"location"</span>: <span className="c-str">"{SITE_CONFIG.locationFull}"</span></div>
                  <div className="code-line">&nbsp;&nbsp;{'}'},</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-prop">"degrees"</span>: [</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"MCA - Mangalayatan University (2027)"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"BCA - MMHAPU Patna (2025)"</span></div>
                  <div className="code-line">&nbsp;&nbsp;],</div>
                  <div className="code-line">&nbsp;&nbsp;<span className="c-prop">"certifications"</span>: [</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"Full Stack Web Dev (Apna College 2024)"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"DSA with Java (Apna College 2024)"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"Java Expert (Ducat 2025)"</span>,</div>
                  <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">"Power BI (Skill Course 2025)"</span></div>
                  <div className="code-line">&nbsp;&nbsp;]</div>
                  <div className="code-line">{'}'}</div>
                </div>
              )}
            </div>

            <div className="terminal-footer">
              <span className="footer-status">● Build: Succeeded | .NET 8.0 SDK</span>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="terminal-link"
              >
                github.com/Anand9899 ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
