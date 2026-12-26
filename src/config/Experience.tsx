import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import ReactIcon from '@/components/technologies/ReactIcon';
import TypeScript from '@/components/technologies/TypeScript';

export interface Technology {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export type EmploymentType =
  | 'Full Time'
  | 'Internship'
  | 'Freelance'
  | 'Contract'
  | 'Certification';

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  isCurrent: boolean;
  isBlur?: boolean;
  employmentType?: EmploymentType;
}

export const experiences: Experience[] = [
  {
    isCurrent: false,
    employmentType: 'Full Time',
    company: 'ONEUPAI SOLUTIONS, INC.',
    position: 'Founding Software Engineer',
    location: 'Orlando, FL, USA (Remote)',
    image: '/company/oneupai.png',
    description: [
      'Served as Founding Software Engineer, working directly with the founder to architect and build multiple multi-tenant SaaS platforms from the ground up, taking products from early concept through production.',
      'Led end-to-end development across backend, frontend, databases, AI integrations, and third-party APIs, establishing scalable architectures and driving technical decisions for customer-facing SaaS features.',
      'Designed automated data and publishing pipelines around the Meta Graph API, replacing manual workflows with reliable, scheduled, retry-safe automation across APIs, React applications, PostgreSQL, and production infrastructure.',
    ],
    startDate: 'October 2025',
    endDate: 'July 2026',
    technologies: [
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'Node.js',
        href: 'https://nodejs.org/',
        icon: <NodeJs />,
      },
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: <PostgreSQL />,
      },
      {
        name: 'TypeScript',
        href: 'https://www.typescriptlang.org/',
        icon: <TypeScript />,
      },
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
    ],
    website: 'https://www.linkedin.com/in/waqaras',
  },
  {
    isCurrent: false,
    employmentType: 'Full Time',
    company: 'AYKAYS Digital Agency',
    position: 'Full Stack Developer',
    location: 'Karachi, Pakistan (Hybrid)',
    image: '/company/aykays.png',
    description: [
      'Developed and shipped multiple full-stack web applications for clients, working across React, Next.js, Node.js, and PostgreSQL.',
      'Built frontend interfaces, backend APIs, database integrations, and customer-facing features end-to-end within an Agile development team.',
      'Collaborated with cross-functional teams to translate requirements into production-ready software, troubleshooting issues and continuously improving application quality.',
    ],
    startDate: 'July 2025',
    endDate: 'September 2025',
    technologies: [
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
      {
        name: 'Node.js',
        href: 'https://nodejs.org/',
        icon: <NodeJs />,
      },
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: <PostgreSQL />,
      },
    ],
    website: 'https://www.linkedin.com/in/waqaras',
  },
  {
    isCurrent: false,
    employmentType: 'Freelance',
    company: 'Fiverr',
    position: 'Freelance Full Stack Developer — Level 2 Seller',
    location: 'Remote',
    image: '/company/fiverr.png',
    description: [
      'Delivered 300+ full-stack web development projects for clients worldwide across React, Node.js, PostgreSQL, and MongoDB, maintaining a 5-star rating and earning Level 2 Seller status.',
    ],
    startDate: 'January 2023',
    endDate: 'June 2025',
    technologies: [
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'Node.js',
        href: 'https://nodejs.org/',
        icon: <NodeJs />,
      },
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: <PostgreSQL />,
      },
      {
        name: 'MongoDB',
        href: 'https://www.mongodb.com/',
        icon: <MongoDB />,
      },
    ],
    website: 'https://www.fiverr.com/',
  },
  {
    isCurrent: false,
    employmentType: 'Certification',
    company: 'Sheryians Coding School',
    position: 'Job Ready AI Powered Cohort — Web, DSA & Aptitude',
    location: 'Online',
    image: '/company/sheryians.png',
    description: [
      'Completed a 6-month Job Ready AI Powered Cohort covering Web Development, Data Structures & Algorithms (DSA), and Aptitude — a program built around job-ready engineering skills.',
    ],
    startDate: 'January 2025',
    endDate: 'June 2025',
    technologies: [
      {
        name: 'JavaScript',
        href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        icon: <JavaScript />,
      },
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'Node.js',
        href: 'https://nodejs.org/',
        icon: <NodeJs />,
      },
    ],
    website: 'https://sheryians.com/',
  },
];
