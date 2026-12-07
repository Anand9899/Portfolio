import { useMemo, useState } from 'react'
import { SKILL_CATEGORY_OPTIONS, SKILLS } from '../data/skills'
import type { SkillCategory } from '../types/portfolio'
import { staggerStyle } from '../utils/motion'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

/**
 * Filterable technical skill matrix driven by the externalized skill catalog.
 */
function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all')

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS
    return SKILLS.filter((skill) => skill.category === activeCategory)
  }, [activeCategory])

  const categories = useMemo(
    () =>
      SKILL_CATEGORY_OPTIONS.map((option) => ({
        ...option,
        count:
          option.id === 'all'
            ? SKILLS.length
            : SKILLS.filter((skill) => skill.category === option.id).length,
      })),
    []
  )

  return (
    <section id="skills" className="section-wrapper skills-section">
      <SectionHeader
        index="03"
        tag="TECHNICAL SKILLS"
        title={
          <>
            Skills &amp; <span>Proficiencies</span>
          </>
        }
        subtitle="Direct technical capabilities based on hands-on project implementations and formal computer science training."
      />

      <Reveal variant="fade-up" delayMs={60}>
        <div className="skills-filter-tabs" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="tab-count">{cat.count}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal variant="fade-up" delayMs={110}>
        <div key={activeCategory} className="skills-matrix-grid">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-matrix-card stagger-card"
              style={staggerStyle(index)}
            >
            <div className="skill-card-top">
              <div className="skill-icon-bubble" aria-hidden="true">
                {skill.icon}
              </div>
              <span className="skill-category-pill">{skill.categoryLabel}</span>
            </div>

            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-description">{skill.desc}</p>
          </div>
        ))}
        </div>
      </Reveal>
    </section>
  )
}

export default Skills
