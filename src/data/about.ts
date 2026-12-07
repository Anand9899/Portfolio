import type { EducationItem, StrengthItem } from '../types/portfolio'

export const EDUCATION_HISTORY: readonly EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Mangalayatan University, Aligarh',
    period: '2025 – Expected 2027',
    status: 'Pursuing (Final Year)',
    details:
      'Specialization in .NET Full Stack Development, Enterprise Software Engineering, Distributed Architectures, and Database Systems.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Maulana Mazharul Haque Arabic and Persian University, Patna (MMHAPU)',
    period: '2021 – 2025',
    status: 'Graduated',
    details:
      'Core Computer Science foundation: Data Structures & Algorithms, Object-Oriented Programming with C# and Java, Web Technologies, and RDBMS.',
  },
  {
    degree: 'Intermediate (10+2)',
    institution: 'Bihar Intermediate Education Council',
    period: '2021',
    status: 'Completed',
    details:
      'Senior Secondary Education with core foundation in Science, Mathematics, and analytical problem-solving.',
  },
  {
    degree: 'Matriculation (10th)',
    institution: 'Central Board of Secondary Education (CBSE)',
    period: '2019',
    status: 'Completed',
    details:
      'Secondary School Education with high academic standing, foundational Sciences, Mathematics, and Computer Basics.',
  },
] as const

export const CORE_STRENGTHS: readonly StrengthItem[] = [
  {
    title: 'Problem-Solving',
    desc: 'Analytical mindset capable of breaking down complex system requirements into modular, efficient code.',
  },
  {
    title: 'Effective Communication',
    desc: 'Clear and collaborative communication across team members, stakeholders, and technical leads.',
  },
  {
    title: 'Teamwork & Leadership',
    desc: 'Collaborative team player with demonstrated leadership and disciplined time management.',
  },
  {
    title: 'Quick Learner & Adaptable',
    desc: 'A quick learner who effortlessly adapts to emerging modern technologies, stacks, and agile environments.',
  },
] as const
