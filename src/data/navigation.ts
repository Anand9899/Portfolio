import type { NavLinkItem, SectionId } from '../types/portfolio'

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About & Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'code-showcase', label: 'Architecture' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS: readonly SectionId[] = NAV_LINKS.map((link) => link.id)
