/**
 * Comprehensive seed data for development and initial dashboard rendering.
 * Pre-populates the application with realistic mock data ensuring all components
 * render beautifully on first load without data-loading delays.
 */

import type {
  Job,
  Candidate,
  StudentResume,
  ResumeScore,
  Recommendation,
  BulletPoint,
} from '@/types';

/**
 * Pre-populated job listings showcasing different departments and statuses.
 * Used to seed the Job Management Matrix component.
 */
export const SEED_JOBS: Job[] = [
  {
    id: 'job-001',
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    description:
      'Lead development of our next-generation platform. Requires expertise in React, Node.js, and cloud infrastructure.',
    requiredSkills: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'AWS',
      'Docker',
      'System Design',
    ],
    applicantCount: 24,
    status: 'active',
    postedDate: new Date('2026-05-01'),
    closingDate: new Date('2026-06-15'),
  },
  {
    id: 'job-002',
    title: 'Product Designer',
    department: 'Design',
    description:
      'Shape the visual and UX direction of our product suite. Collaborate with engineering and product teams.',
    requiredSkills: [
      'Figma',
      'User Research',
      'Prototyping',
      'Design Systems',
      'A/B Testing',
    ],
    applicantCount: 18,
    status: 'active',
    postedDate: new Date('2026-05-05'),
    closingDate: new Date('2026-06-20'),
  },
  {
    id: 'job-003',
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    description:
      'Manage cloud infrastructure and CI/CD pipelines. Ensure system reliability and security at scale.',
    requiredSkills: [
      'Kubernetes',
      'AWS',
      'Terraform',
      'Monitoring',
      'Security',
      'Linux',
      'Python',
    ],
    applicantCount: 12,
    status: 'draft',
    postedDate: new Date('2026-05-10'),
  },
];

/**
 * Pre-populated candidates at various pipeline stages.
 * Demonstrates the full hiring workflow from application through offer.
 */
export const SEED_CANDIDATES: Candidate[] = [
  {
    id: 'cand-001',
    name: 'Alice Chen',
    email: 'alice.chen@email.com',
    phone: '+1 (555) 123-4567',
    position: 'Screening',
    jobId: 'job-001',
    resume: `ALICE CHEN
Senior Full-Stack Engineer | React | Node.js | TypeScript
alice.chen@email.com | +1 (555) 123-4567 | linkedin.com/in/alicechen

PROFESSIONAL SUMMARY
Experienced full-stack engineer with 6 years building scalable web applications. Proficient in modern JavaScript ecosystems with proven ability to lead technical initiatives and mentor junior developers.

EXPERIENCE
Senior Engineer | TechCorp Solutions | Jan 2023 - Present
- Led redesign of customer dashboard, reducing load time by 65% through React optimization and API caching
- Architected microservices infrastructure using Node.js and Docker, serving 2M+ daily active users
- Mentored 4 junior engineers through code reviews and technical workshops

Full-Stack Engineer | StartupXYZ | Jun 2020 - Dec 2022
- Built real-time collaboration features using WebSockets, enabling 50K+ concurrent users
- Implemented automated testing pipeline, increasing code coverage from 42% to 89%
- Collaborated with design team to implement responsive UI supporting 15+ locales

SKILLS
Languages: JavaScript, TypeScript, Python, SQL
Frontend: React, Next.js, Tailwind CSS, Redux, Jest
Backend: Node.js, Express, PostgreSQL, MongoDB, GraphQL
DevOps: AWS, Docker, Kubernetes, CI/CD pipelines
Other: System Design, API Design, Agile/Scrum`,
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    experience: [
      {
        id: 'exp-001',
        company: 'TechCorp Solutions',
        jobTitle: 'Senior Engineer',
        duration: 'Jan 2023 - Present',
        description: 'Led dashboard redesign and microservices architecture',
      },
      {
        id: 'exp-002',
        company: 'StartupXYZ',
        jobTitle: 'Full-Stack Engineer',
        duration: 'Jun 2020 - Dec 2022',
        description: 'Real-time collaboration features and testing pipeline',
      },
    ],
    appliedDate: new Date('2026-05-15'),
    lastUpdated: new Date('2026-05-22'),
    notes: 'Strong technical background. Excellent code quality in portfolio. Recommend for technical interview.',
    score: 88,
    actionHistory: [
      {
        id: 'log-001',
        type: 'status_change',
        timestamp: new Date('2026-05-18'),
        description: 'Moved from Applied to Screening',
        performedBy: 'Sarah Johnson',
      },
      {
        id: 'log-002',
        type: 'note_added',
        timestamp: new Date('2026-05-22'),
        description: 'Added technical assessment feedback',
        performedBy: 'Mike Chen',
      },
    ],
  },
  {
    id: 'cand-002',
    name: 'Marcus Williams',
    email: 'marcus.w@email.com',
    phone: '+1 (555) 234-5678',
    position: 'Interviewing',
    jobId: 'job-001',
    resume: `MARCUS WILLIAMS
Full-Stack Engineer | React | Backend Development
marcus.w@email.com | +1 (555) 234-5678

PROFESSIONAL SUMMARY
Passionate engineer with 4 years of experience building web applications. Strong problem-solving skills and enthusiasm for learning new technologies.

EXPERIENCE
Engineer | WebDev Inc. | Mar 2022 - Present
- Developed multiple customer-facing features using React and TypeScript
- Improved API response times by optimizing database queries

Previous Roles:
- Junior Developer at CodeBase Corp (2021-2022)`,
    skills: ['React', 'JavaScript', 'Node.js', 'PostgreSQL'],
    experience: [
      {
        id: 'exp-003',
        company: 'WebDev Inc.',
        jobTitle: 'Engineer',
        duration: 'Mar 2022 - Present',
        description: 'Customer-facing features and database optimization',
      },
    ],
    appliedDate: new Date('2026-05-12'),
    lastUpdated: new Date('2026-05-25'),
    notes: 'Solid performer. Moving to technical interview phase.',
    actionHistory: [
      {
        id: 'log-003',
        type: 'status_change',
        timestamp: new Date('2026-05-19'),
        description: 'Advanced to Interviewing',
        performedBy: 'Sarah Johnson',
      },
      {
        id: 'log-004',
        type: 'interview_scheduled',
        timestamp: new Date('2026-05-25'),
        description: 'Technical interview scheduled for May 28, 2026 at 2:00 PM',
        performedBy: 'HR Team',
      },
    ],
  },
  {
    id: 'cand-003',
    name: 'Emma Rodriguez',
    email: 'emma.r@email.com',
    phone: '+1 (555) 345-6789',
    position: 'Offered',
    jobId: 'job-002',
    resume: `EMMA RODRIGUEZ
Product Designer | UX/UI Specialist
emma.r@email.com | +1 (555) 345-6789

PROFESSIONAL SUMMARY
Creative designer with 5 years of experience designing user-centric digital products. Expertise in design systems, user research, and Figma.

EXPERIENCE
Senior Product Designer | DesignStudio | Sep 2021 - Present
- Led design system initiative used across 8 products
- Conducted user research studies resulting in 35% improvement in key metrics

Junior Designer | Creative Agency | 2019-2021`,
    skills: ['Figma', 'User Research', 'Design Systems', 'Prototyping'],
    experience: [
      {
        id: 'exp-004',
        company: 'DesignStudio',
        jobTitle: 'Senior Product Designer',
        duration: 'Sep 2021 - Present',
        description: 'Design systems and user research',
      },
    ],
    appliedDate: new Date('2026-05-08'),
    lastUpdated: new Date('2026-05-26'),
    notes: 'Outstanding portfolio. Design system work is impressive. Ready for offer stage.',
    actionHistory: [
      {
        id: 'log-005',
        type: 'status_change',
        timestamp: new Date('2026-05-24'),
        description: 'Advanced to Offered',
        performedBy: 'HR Team',
      },
      {
        id: 'log-006',
        type: 'offer_made',
        timestamp: new Date('2026-05-26'),
        description: 'Formal offer extended with competitive package',
        performedBy: 'Hiring Manager',
      },
    ],
  },
  {
    id: 'cand-004',
    name: 'David Zhang',
    email: 'david.z@email.com',
    phone: '+1 (555) 456-7890',
    position: 'Applied',
    jobId: 'job-001',
    resume: `DAVID ZHANG
Software Engineer
david.z@email.com

EXPERIENCE
Software Developer | Various Companies
- Worked on web projects
- Some experience with React and JavaScript`,
    skills: ['JavaScript', 'React'],
    experience: [
      {
        id: 'exp-005',
        company: 'Various',
        jobTitle: 'Software Developer',
        duration: '2021-Present',
        description: 'Web development',
      },
    ],
    appliedDate: new Date('2026-05-26'),
    lastUpdated: new Date('2026-05-26'),
    notes: 'Application received. Pending initial review.',
    actionHistory: [
      {
        id: 'log-007',
        type: 'status_change',
        timestamp: new Date('2026-05-26'),
        description: 'Application received',
        performedBy: 'System',
      },
    ],
  },
  {
    id: 'cand-005',
    name: 'Priya Patel',
    email: 'priya.p@email.com',
    phone: '+1 (555) 567-8901',
    position: 'Rejected',
    jobId: 'job-001',
    resume: `PRIYA PATEL
Entry Level Developer
priya.p@email.com

SKILLS
- Learning JavaScript
- Basic HTML/CSS`,
    skills: ['JavaScript', 'HTML', 'CSS'],
    experience: [],
    appliedDate: new Date('2026-05-10'),
    lastUpdated: new Date('2026-05-20'),
    notes: 'Experience level does not meet Senior Engineer requirements.',
    actionHistory: [
      {
        id: 'log-008',
        type: 'status_change',
        timestamp: new Date('2026-05-20'),
        description: 'Moved to Rejected',
        performedBy: 'Sarah Johnson',
      },
      {
        id: 'log-009',
        type: 'rejected',
        timestamp: new Date('2026-05-20'),
        description: 'Insufficient experience for role',
        performedBy: 'Hiring Manager',
      },
    ],
  },
];

/**
 * Seed recommendation data for resume scoring.
 * Provides actionable feedback across all scoring categories.
 */
export const SEED_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-001',
    category: 'impact',
    severity: 'high',
    message: 'Missing quantifiable metrics in 3 bullet points',
    example: '"Responsible for backend development" lacks numbers',
    suggestions: [
      'Add specific metrics: performance improvements, scale metrics',
      'Use framework: "Improved X by Y%, reducing costs by $Z"',
    ],
  },
  {
    id: 'rec-002',
    category: 'skills',
    severity: 'high',
    message: 'No mention of distributed databases or system design',
    example: 'Job description emphasizes database architecture expertise',
    suggestions: [
      'Add experience with PostgreSQL, MongoDB, or Redis',
      'Include system design project examples',
    ],
  },
  {
    id: 'rec-003',
    category: 'formatting',
    severity: 'medium',
    message: 'Inconsistent date formatting across experience sections',
    example: 'Some entries use "Jan 2023 - Present", others use "2023-01"',
    suggestions: ['Standardize to "Month Year - Month Year" format'],
  },
  {
    id: 'rec-004',
    category: 'structure',
    severity: 'low',
    message: 'Missing skills section summary',
    suggestions: ['Add a dedicated "Technical Skills" section early in resume'],
  },
];

/**
 * Seed bullet points for the X-Y-Z optimizer demonstration.
 * Shows weak points and their optimized counterparts.
 */
export const SEED_BULLET_POINTS: BulletPoint[] = [
  {
    id: 'bp-001',
    original: 'Responsible for writing backend code',
    optimized:
      'Architected and maintained backend services serving 2M+ daily active users, reducing API latency by 45%',
    formula: 'xyz',
    score: 8,
  },
  {
    id: 'bp-002',
    original: 'Worked on React components',
    optimized:
      'Built 30+ reusable React components within design system, improving development velocity by 35% across 5 teams',
    formula: 'xyz',
    score: 7,
  },
  {
    id: 'bp-003',
    original: 'Helped with testing',
    optimized:
      'Designed and implemented comprehensive test suite increasing code coverage from 42% to 89%, preventing 50+ production bugs',
    formula: 'xyz',
    score: 9,
  },
];

/**
 * Seed student resume profile with complete analysis.
 * Used to populate the resume checker dashboard on initial load.
 */
export const SEED_STUDENT_RESUME: StudentResume = {
  id: 'resume-001',
  fileName: 'john_doe_resume.pdf',
  uploadedDate: new Date('2026-05-20'),
  rawText: `JOHN DOE
Full-Stack Software Engineer | React | Node.js | AWS
john.doe@email.com | (555) 123-4567 | linkedin.com/in/johndoe

PROFESSIONAL SUMMARY
Software engineer with 3 years of experience building scalable web applications using modern JavaScript frameworks. Passionate about clean code and continuous learning.

EXPERIENCE
Software Engineer | TechStartup Inc. | Jan 2023 - Present
- Responsible for developing React components for the dashboard
- Worked on API development using Node.js and Express
- Helped maintain PostgreSQL databases
- Participated in code reviews and pair programming sessions

Junior Developer | CodeBase Solutions | Jun 2021 - Dec 2022
- Worked on various web projects using React and JavaScript
- Fixed bugs and resolved issues reported by QA team
- Assisted senior developers with backend tasks

SKILLS
Languages: JavaScript, TypeScript, Python, SQL
Frontend: React, HTML, CSS, Tailwind CSS, Redux
Backend: Node.js, Express, PostgreSQL, MongoDB
Tools: Git, GitHub, VS Code, npm, Docker
Other: REST APIs, Agile/Scrum, Debugging

EDUCATION
Bachelor of Science in Computer Science
State University | Graduated May 2021`,
  score: {
    overall: 62,
    impact: 18, // out of 30
    formatting: 16, // out of 20
    skills: 18, // out of 30
    structure: 10, // out of 20
    feedback: SEED_RECOMMENDATIONS,
  },
  bulletPoints: SEED_BULLET_POINTS,
  targetJobDescription: `We're hiring a Senior Full-Stack Engineer to lead our platform development. 
Requirements:
- 5+ years of full-stack development experience
- Expertise in React, TypeScript, and Node.js
- Strong system design and architecture knowledge
- Experience with distributed databases and caching
- AWS and Docker proficiency
- Leadership and mentoring experience

Nice to haves:
- Kubernetes experience
- GraphQL knowledge
- Open source contributions`,
  missingKeywords: [
    'System Design',
    'Leadership',
    'Mentoring',
    'Kubernetes',
    'GraphQL',
    'Distributed Systems',
    'Performance Optimization',
    'Architectural Decision Making',
  ],
};
