export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'skills'
  | 'certifications'
  | 'projects'
  | 'code-showcase'
  | 'contact'

export interface NavLinkItem {
  id: SectionId
  label: string
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  status: string
  details: string
}

export interface StrengthItem {
  title: string
  desc: string
}

export interface ExperienceHighlight {
  label: string
  val: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  type: string
  location?: string
  certificate: string
  summary: string
  bullets: string[]
  skills: string[]
  highlights: ExperienceHighlight[]
}

export type SkillCategory = 'all' | 'backend' | 'frontend' | 'concepts' | 'database' | 'tools'

export type SkillGroup = Exclude<SkillCategory, 'all'>

export interface SkillItem {
  name: string
  category: SkillGroup
  categoryLabel: string
  level: string
  proficiency: number
  icon: string
  desc: string
}

export interface CertificationItem {
  title: string
  issuer: string
  year: string
  icon: string
  badgeColor: string
  skillsCovered: string[]
  description: string
}

export type ProjectCategory = 'all' | 'fullstack' | 'dotnet' | 'nodejs' | 'frontend' | 'ai' | 'java'

export interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle: string
  category: ProjectCategory
  categories: ProjectCategory[]
  categoryLabel: string
  description: string
  resumeBullets: string[]
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  featured: boolean
}

export interface ProjectFilterOption {
  id: ProjectCategory
  label: string
}

export type CodeTab = 'controller' | 'repository' | 'dbcontext' | 'sql'

export interface CodeSnippetItem {
  title: string
  filename: string
  language: string
  code: string
  notes: string
}

export interface CodeTabOption {
  id: CodeTab
  icon: string
  label: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactSubmissionResult {
  success: boolean
  errorMessage?: string
  toastMessage: string
}
