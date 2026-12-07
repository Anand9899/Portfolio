import type { CertificationItem } from '../types/portfolio'

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    title: 'Full Stack .NET Developer Internship Certificate',
    issuer: 'MNJ Software Pvt. Ltd.',
    year: 'Sep 07 – Nov 25, 2026',
    icon: '💼',
    skillsCovered: [
      'ASP.NET Core 10',
      'React 19',
      'SQL Server (17 Tables)',
      'JWT & PBKDF2 Auth',
      'IDOR Security',
      'xUnit Tests',
    ],
    description:
      'Engineered a 7-step candidate application wizard and HR Admin dashboard with role-based JWT auth, magic-byte upload validation, transactional correction emails, and 35 automated xUnit tests.',
  },
  {
    title: 'Full Stack Development Internship Certificate',
    issuer: 'Sysslan IT Solutions',
    year: 'Sep 2026',
    icon: '🏢',
    skillsCovered: [
      'Full Stack Development',
      'Frontend UI',
      'REST APIs',
      'Backend Services',
      'SQL Database',
      'Authentication',
    ],
    description:
      'Practical industry internship involving responsive UI design, backend service exposure, REST APIs integration, database management, and authentication workflows.',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Apna College',
    year: '2024',
    icon: '💻',
    skillsCovered: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React', 'Node & Express', 'MongoDB'],
    description:
      'Comprehensive program covering frontend and backend engineering, modern JavaScript, component architectures, and responsive web design.',
  },
  {
    title: 'DSA with Java',
    issuer: 'Apna College',
    year: '2024',
    icon: '⚡',
    skillsCovered: ['Data Structures', 'Algorithms', 'Time & Space Complexity', 'Recursion', 'OOP'],
    description:
      'In-depth problem solving, algorithm design, arrays, linked lists, stacks, queues, trees, searching, sorting, and optimization.',
  },
  {
    title: 'Java Expert',
    issuer: 'Ducat',
    year: '2025',
    icon: '☕',
    skillsCovered: ['Core Java', 'Advanced Java', 'JSP & Servlets', 'JDBC', 'Multi-threading', 'MVC'],
    description:
      'Advanced enterprise Java application development, database connectivity via JDBC, server-side web components, and MVC architecture.',
  },
  {
    title: 'Microsoft Power BI',
    issuer: 'Skill Course',
    year: '2025',
    icon: '📊',
    skillsCovered: [
      'Data Modeling',
      'DAX Queries',
      'Business Intelligence',
      'Interactive Dashboards',
      'Reports',
    ],
    description:
      'Data transformation, relational analytics, building executive dashboards, and visual business intelligence reports.',
  },
] as const
