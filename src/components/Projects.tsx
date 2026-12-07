import { useMemo, useState } from 'react'
import { PROJECT_FILTER_OPTIONS, PROJECTS } from '../data/projects'
import type { ProjectCategory } from '../types/portfolio'
import { staggerStyle } from '../utils/motion'
import { GitHubIcon } from './Icons'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

function getCategoryCount(category: ProjectCategory): number {
  if (category === 'all') return PROJECTS.length
  return PROJECTS.filter((project) => project.categories.includes(category)).length
}

/**
 * Showcases public GitHub repositories with category filtering and direct source links.
 */
function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('all')

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS
    return PROJECTS.filter((project) => project.categories.includes(filter))
  }, [filter])

  return (
    <section id="projects" className="section-wrapper projects-section">
      <SectionHeader
        index="05"
        tag="FEATURED WORK"
        title={<span>Projects</span>}
        subtitle="A showcase of full-stack web applications, robust backend APIs, and enterprise solutions built with .NET Core, Java, and modern web technologies."
      />

      <Reveal variant="fade-up" delayMs={60}>
        <div className="projects-toolbar">
          <div className="projects-filter-tabs" role="tablist" aria-label="Project category filters">
            {PROJECT_FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={filter === option.id}
                className={`filter-tab-btn ${filter === option.id ? 'active' : ''}`}
                onClick={() => setFilter(option.id)}
              >
                {option.label} ({getCategoryCount(option.id)})
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {filteredProjects.length > 0 ? (
        <Reveal variant="fade-up" delayMs={100}>
          <div key={filter} className="projects-grid">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`project-showcase-card stagger-card ${project.featured ? 'featured-card' : ''}`}
                style={staggerStyle(index)}
              >
              <div className="project-card-header">
                <div className="project-meta">
                  <span className="project-index">{project.number}</span>
                  <span className={`project-badge badge-${project.category}`}>
                    {project.categoryLabel}
                  </span>
                  {project.featured && <span className="featured-pill">★ Key Project</span>}
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="github-icon-btn"
                  title="View repository on GitHub"
                  aria-label={`View ${project.title} repository on GitHub`}
                >
                  <GitHubIcon size={20} strokeWidth={2} />
                </a>
              </div>

              <div className="project-card-body">
                <h3 className="project-heading">{project.title}</h3>
                <h4 className="project-tagline">{project.subtitle}</h4>
                <p className="project-desc">{project.description}</p>

                <div className="project-highlights">
                  <span className="highlights-title">Implementation Highlights:</span>
                  <ul>
                    {project.resumeBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card-footer">
                <div className="project-actions-row">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link-primary"
                    title="View Source Code on GitHub"
                  >
                    <GitHubIcon size={18} strokeWidth={2} />
                    <span>SOURCE CODE</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-live"
                      title="Open Live Application"
                    >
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
                        <circle cx="12" cy="12" r="10"></circle>
                        <polygon points="10 8 16 12 10 16 10 8"></polygon>
                      </svg>
                      <span>LIVE DEMO</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        </Reveal>
      ) : (
        <div className="projects-empty-state">
          <div className="empty-icon" aria-hidden="true">
            📁
          </div>
          <h3>No projects found</h3>
          <p>No project found in this category.</p>
          <button type="button" className="reset-filter-btn" onClick={() => setFilter('all')}>
            Reset Filters
          </button>
        </div>
      )}
    </section>
  )
}

export default Projects
