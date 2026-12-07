import type { ExperienceItem } from '../types/portfolio'

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    role: 'Full Stack .NET Developer Intern',
    company: 'MNJ Software Pvt. Ltd.',
    period: 'Sep 07 – Nov 25, 2026',
    type: 'Internship',
    certificate: 'MNJ Software Pvt. Ltd. | Full Stack .Net Developer Sep 07 – Nov 25, 2026',
    summary:
      'Built an enterprise 7-step candidate application platform and HR administration dashboard using React 19, ASP.NET Core 10, and SQL Server with hardened API security, transactional email workflows, and automated xUnit testing.',
    bullets: [
      'Built a 7-step candidate application wizard in React 19 and ASP.NET Core 10 backed by 17 SQL Server tables.',
      'Secured APIs with role-based JWT auth, PBKDF2 hashing, ownership IDOR checks, and magic-byte file upload validation.',
      'Developed an HR Admin dashboard with search, pipeline filters, transactional correction emails, document preview, and CSV export.',
      'Eliminated N+1 list queries and added 35 automated xUnit unit and integration tests for reliability.',
    ],
    skills: [
      'ASP.NET Core 10',
      'React 19',
      'C#',
      'SQL Server (17 Tables)',
      'JWT Auth',
      'PBKDF2 Hashing',
      'IDOR Security',
      'xUnit Testing',
      'RESTful APIs',
      'CSV Export',
    ],
    highlights: [
      { label: 'Stack', val: 'React 19, ASP.NET Core 10 & SQL Server' },
      { label: 'Database & Tests', val: '17 SQL Tables & 35 xUnit Tests' },
      { label: 'Security', val: 'JWT Auth, PBKDF2 & IDOR Checks' },
    ],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'Sysslan IT Solutions',
    period: 'Aug 2026 – Sep 2026',
    type: 'Internship',
    location: 'Noida, UP / Remote',
    certificate: 'Sysslan IT Solutions | Full Stack Development Sep 2026',
    summary:
      'Completed an intensive Full Stack Development Internship focusing on end-to-end web application architecture, responsive user interface engineering, and robust backend REST API integrations.',
    bullets: [
      'Completed a Full Stack Development Internship involving practical web application development.',
      'Worked on responsive user interface development and frontend application development using modern web standards.',
      'Gained practical exposure to backend services and RESTful APIs architecture.',
      'Worked with database integration, authentication, debugging, and testing.',
    ],
    skills: [
      'ASP.NET Core',
      'C#',
      'RESTful APIs',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'SQL Server',
      'CRUD Operations',
      'Git & GitHub',
      'Postman',
    ],
    highlights: [
      { label: 'Domain', val: 'Full Stack Web Development' },
      { label: 'Role Type', val: 'Practical Industry Internship' },
      { label: 'Focus', val: 'Frontend UI & REST API Integration' },
    ],
  },
] as const
