import CSS from '@/components/technologies/CSS';
import Bun from '@/components/technologies/Bun';
import Docker from '@/components/technologies/Docker';
import ExpressJs from '@/components/technologies/ExpressJs';
import Figma from '@/components/technologies/Figma';
import Git from '@/components/technologies/Git';
import Github from '@/components/technologies/Github';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import Laravel from '@/components/technologies/Laravel';
import Linux from '@/components/technologies/Linux';
import MongoDB from '@/components/technologies/MongoDB';
import MySQL from '@/components/technologies/MySQL';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import Php from '@/components/technologies/Php';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Postman from '@/components/technologies/Postman';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';
import Vue from '@/components/technologies/Vue';
import type { ReactNode } from 'react';

export interface SkillItem {
  name: string;
  href: string;
  icon: ReactNode;
}

export interface SkillGroup {
  label: string;
  skills: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    skills: [
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'TypeScript',
        href: 'https://www.typescriptlang.org/',
        icon: <TypeScript />,
      },
      {
        name: 'JavaScript',
        href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        icon: <JavaScript />,
      },
      {
        name: 'Vue',
        href: 'https://vuejs.org/',
        icon: <Vue />,
      },
      {
        name: 'Tailwind CSS',
        href: 'https://tailwindcss.com/',
        icon: <TailwindCss />,
      },
      {
        name: 'HTML',
        href: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
        icon: <Html />,
      },
      {
        name: 'CSS',
        href: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
        icon: <CSS />,
      },
    ],
  },
  {
    label: 'Backend',
    skills: [
      {
        name: 'Node.js',
        href: 'https://nodejs.org/',
        icon: <NodeJs />,
      },
      {
        name: 'Express.js',
        href: 'https://expressjs.com/',
        icon: <ExpressJs />,
      },
      {
        name: 'PHP',
        href: 'https://www.php.net/',
        icon: <Php />,
      },
      {
        name: 'Laravel',
        href: 'https://laravel.com/',
        icon: <Laravel />,
      },
    ],
  },
  {
    label: 'Databases & ORMs',
    skills: [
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
      {
        name: 'MySQL',
        href: 'https://www.mysql.com/',
        icon: <MySQL />,
      },
      {
        name: 'Redis',
        href: 'https://redis.io/',
        icon: <Redis />,
      },
      {
        name: 'Prisma',
        href: 'https://www.prisma.io/',
        icon: <Prisma />,
      },
    ],
  },
  {
    label: 'DevOps & Tooling',
    skills: [
      {
        name: 'Vercel',
        href: 'https://vercel.com/',
        icon: <Vercel />,
      },
      {
        name: 'Docker',
        href: 'https://www.docker.com/',
        icon: <Docker />,
      },
      {
        name: 'Git',
        href: 'https://git-scm.com/',
        icon: <Git />,
      },
      {
        name: 'GitHub',
        href: 'https://github.com/',
        icon: <Github />,
      },
      {
        name: 'Linux',
        href: 'https://www.kernel.org/',
        icon: <Linux />,
      },
      {
        name: 'Bun',
        href: 'https://bun.sh/',
        icon: <Bun />,
      },
      {
        name: 'Postman',
        href: 'https://www.postman.com/',
        icon: <Postman />,
      },
      {
        name: 'Figma',
        href: 'https://www.figma.com/',
        icon: <Figma />,
      },
    ],
  },
];

/** Flat list of every skill across all groups. */
export const skills: SkillItem[] = skillGroups.flatMap((group) => group.skills);
