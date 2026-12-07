import { CERTIFICATIONS } from '../data/certifications'
import { staggerStyle } from '../utils/motion'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

/**
 * Displays verified internship credentials and technical certifications.
 */
function Certifications() {
  return (
    <section id="certifications" className="section-wrapper certifications-section">
      <SectionHeader
        index="04"
        tag="PROFESSIONAL CREDENTIALS"
        title={
          <>
            Certifications &amp; <span>Training</span>
          </>
        }
        subtitle="Industry recognized certifications and specialized technical training completed from verified institutes."
      />

      <Reveal variant="fade-up" delayMs={80}>
        <div className="certifications-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className="certification-card stagger-card"
              style={staggerStyle(index)}
            >
            <div className="cert-card-header">
              <div className="cert-icon-box" aria-hidden="true">
                {cert.icon}
              </div>
              <div className="cert-year-badge">{cert.year}</div>
            </div>

            <h3 className="cert-title">{cert.title}</h3>
            <div className="cert-issuer">
              <span>Issued by:</span>
              <strong>{cert.issuer}</strong>
            </div>

            <p className="cert-desc">{cert.description}</p>

            <div className="cert-tags">
              {cert.skillsCovered.map((tag) => (
                <span key={tag} className="cert-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
        </div>
      </Reveal>
    </section>
  )
}

export default Certifications
