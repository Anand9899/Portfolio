import { EXPERIENCES } from '../data/experience'
import { staggerStyle } from '../utils/motion'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

/**
 * Renders internship experience cards side-by-side on desktop screens,
 * detailing responsibilities, metrics, stack badges, and verified credentials.
 */
function Experience() {
  return (
    <section id="experience" className="section-wrapper experience-section">
      <SectionHeader
        index="02"
        tag="WORK & INTERNSHIP"
        title={
          <>
            Work <span>Experience</span>
          </>
        }
        subtitle="Practical industry training, full-stack software development, and real-world web application exposure."
      />

      <Reveal variant="fade-up" delayMs={80}>
        <div className="experience-container">
          {EXPERIENCES.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="experience-card stagger-card"
              style={staggerStyle(index)}
            >
            <div className="experience-card-header">
              <div className="exp-company-info">
                <div className="exp-icon-box" aria-hidden="true">🏢</div>
                <div>
                  <h3 className="exp-role-title">{exp.role}</h3>
                  <div className="exp-company-name">
                    <span>{exp.company}</span>
                    {exp.location && (
                      <>
                        <span className="exp-dot-sep">•</span>
                        <span className="exp-location">{exp.location}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="exp-meta-badges">
                <span className="exp-period-badge">{exp.period}</span>
                <span className="exp-type-badge">✓ Verified {exp.type}</span>
              </div>
            </div>

            <p className="exp-summary-text">{exp.summary}</p>

            <div className="exp-responsibilities">
              <h4 className="exp-subheading">Key Contributions &amp; Responsibilities:</h4>
              <ul className="exp-bullets-list">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="exp-bullet-item">
                    <span className="exp-bullet-icon" aria-hidden="true">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="exp-highlights-row">
              {exp.highlights.map((highlight) => (
                <div key={highlight.label} className="exp-highlight-chip">
                  <span className="chip-label">{highlight.label}:</span>
                  <span className="chip-val">{highlight.val}</span>
                </div>
              ))}
            </div>

            <div className="exp-skills-section">
              <span className="skills-title">Technologies &amp; Tools Used:</span>
              <div className="exp-skills-pills">
                {exp.skills.map((skill) => (
                  <span key={skill} className="exp-skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="exp-certificate-banner">
              <div className="cert-banner-left">
                <span className="cert-badge-icon" aria-hidden="true">📜</span>
                <div>
                  <span className="cert-banner-title">Internship Credential</span>
                  <span className="cert-banner-desc">{exp.certificate}</span>
                </div>
              </div>
              <span className="cert-status-tag">Verified Certificate</span>
            </div>
          </div>
        ))}
        </div>
      </Reveal>
    </section>
  )
}

export default Experience
