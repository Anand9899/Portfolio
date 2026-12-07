import { CORE_STRENGTHS, EDUCATION_HISTORY } from '../data/about'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

/**
 * Displays developer narrative background, core strengths, and academic timeline.
 */
function About() {
  return (
    <section id="about" className="section-wrapper about-section">
      <SectionHeader
        index="01"
        tag="BACKGROUND & EDUCATION"
        title={
          <>
            About &amp; <span>Education</span>
          </>
        }
        subtitle="Final-year MCA student specializing in .NET Full Stack Development, passionate about building scalable, responsive, and user-friendly web applications."
      />

      <div className="about-grid">
        <Reveal variant="fade-left">
          <div className="about-narrative">
          <h3 className="about-lead">
            Passionate .NET Developer building scalable web applications with ASP.NET Core, C#, and SQL Server.
          </h3>
          <p>
            I am <strong>Anand Kumar Mishra</strong>, based in <strong>Ashok Nagar, Delhi</strong>. I am currently pursuing my{' '}
            <strong>Master of Computer Applications (MCA)</strong> at{' '}
            <strong>Mangalayatan University, Aligarh (Expected 2027)</strong>, having completed my{' '}
            <strong>Bachelor of Computer Applications (BCA)</strong> from <strong>MMHAPU Patna</strong> in 2025.
          </p>
          <p>
            My technical expertise encompasses hands-on development using{' '}
            <strong>ASP.NET Core, ASP.NET MVC 5, ASP.NET Core Web API, ASP.NET Web Forms, and C#</strong> for backend
            architectures, alongside <strong>SQL Server &amp; MySQL</strong> for transactional databases. On the frontend, I create
            modern, responsive interfaces using <strong>HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5</strong>.
          </p>
          <p>
            I have deep practical experience implementing <strong>MVC Architecture, RESTful APIs, and efficient CRUD operations</strong>,
            utilizing modern engineering tools like <strong>Visual Studio 2019/2022, Git, GitHub, and Postman</strong>.
          </p>

          <div className="strengths-wrapper">
            <h4 className="strengths-heading">Key Personal &amp; Technical Strengths</h4>
            <div className="strengths-grid">
              {CORE_STRENGTHS.map((strength) => (
                <div key={strength.title} className="strength-card">
                  <div className="strength-bullet" aria-hidden="true">✓</div>
                  <div className="strength-content">
                    <h5>{strength.title}</h5>
                    <p>{strength.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>

        <Reveal variant="fade-right" delayMs={120}>
        <div className="about-education-column">
          <div className="timeline-header-card">
            <div className="edu-badge">
              <span aria-hidden="true">🎓</span>
              <span>ACADEMIC ROADMAP</span>
            </div>
            <h4 className="timeline-title">Education Milestones</h4>
          </div>

          <div className="education-timeline">
            {EDUCATION_HISTORY.map((edu, idx) => (
              <div key={edu.degree} className="timeline-item">
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                  {idx < EDUCATION_HISTORY.length - 1 && <div className="marker-line"></div>}
                </div>
                <div className="timeline-content-card">
                  <div className="timeline-period-badge">{edu.period}</div>
                  <h5 className="timeline-degree">{edu.degree}</h5>
                  <div className="timeline-institution">{edu.institution}</div>
                  <p className="timeline-details">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
