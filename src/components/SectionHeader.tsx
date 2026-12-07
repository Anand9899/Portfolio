import type { ReactNode } from 'react'

interface SectionHeaderProps {
  index: string
  tag: string
  title: ReactNode
  subtitle: string
}

/**
 * Shared header block rendered across all numbered portfolio sections.
 */
function SectionHeader({ index, tag, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div className="section-tag">
        <span>{index}</span>
        <span className="tag-line" aria-hidden="true"></span>
        <span>{tag}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  )
}

export default SectionHeader
