import ChatGPT from '@/components/technologies/ChatGPT';
import LangChain from '@/components/technologies/LangChain';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    title: 'BotraAI',
    description:
      'AI Customer Support SaaS — businesses create AI agents from their website, PDFs, and documents that answer customer questions from their own knowledge base.',
    image: '/project/botraai.png',
    link: 'https://botraai.com',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Prisma', icon: <Prisma key="prisma" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'LangChain', icon: <LangChain key="langchain" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
    ],
    live: 'https://botraai.com',
    details: true,
    projectDetailsPageSlug: '/projects/botraai',
    isWorking: true,
    detailContent: {
      overview:
        'BotraAI is a production AI customer support platform I built and launched from scratch as solo founder — enabling businesses to create AI agents from their website, PDFs, and documents that answer customer questions from their own knowledge base.',
      highlightsLabel: 'BotraAI includes:',
      highlights: [
        'Complete AI/RAG infrastructure: website crawling, document ingestion, embeddings, vector search, and context retrieval for grounded, real-time conversations',
        'LLM orchestration with streaming responses for natural customer conversations',
        'Agent dashboard and embeddable chat widget for any website',
        'Appointment booking with Google Calendar integration',
        'Authentication, billing, and multi-tenant backend',
        'Cloud deployment running reliably in production',
      ],
      outcome:
        'A complete, production AI customer support product — from RAG pipeline to billing — serving real business customers.',
    },
  },
  {
    title: 'OneUpAI',
    description:
      'AI Website Builder — a multi-tenant SaaS that lets businesses launch websites in minutes through intelligent onboarding, dynamic templates, and Stripe subscriptions.',
    image: '/project/oneupai.png',
    link: 'https://oneupai.com',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Prisma', icon: <Prisma key="prisma" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    live: 'https://oneupai.com',
    details: true,
    projectDetailsPageSlug: '/projects/oneupai',
    isWorking: true,
    detailContent: {
      overview:
        'OneUpAI is a multi-tenant AI website builder that enables businesses to launch websites in minutes through intelligent onboarding, dynamic templates, Stripe subscriptions, and Google Calendar booking.',
      highlightsLabel: 'OneUpAI includes:',
      highlights: [
        'Scalable Next.js/TypeScript monorepo architecture with Prisma and Redis/BullMQ',
        'Reusable template infrastructure with white-label capabilities',
        'Idempotent billing and webhook pipelines that stay reliable under retries',
        'RAG-powered chat for AI-driven customer experiences',
        'Intelligent onboarding that takes users from sign-up to live site in minutes',
      ],
      outcome:
        'A production-grade, multi-tenant AI website builder with resilient SaaS infrastructure underneath.',
    },
  },
  {
    title: 'Wonkerbots.ai',
    description:
      'AI Agent Marketplace — 15+ specialized agents that turn a prompt and optional assets into videos, 3D models, UGC content, stories, and other finished media.',
    image: '/project/wonkerbots.png',
    link: 'https://wonkerbots.ai',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'LangChain', icon: <LangChain key="langchain" /> },
      { name: 'ChatGPT', icon: <ChatGPT key="chatgpt" /> },
    ],
    live: 'https://wonkerbots.ai',
    details: true,
    projectDetailsPageSlug: '/projects/wonkerbots',
    isWorking: true,
    detailContent: {
      overview:
        'Wonkerbots.ai is an AI agents marketplace I built and launched with 15+ specialized agents — enabling users to create videos, 3D models, UGC content, stories, and other media from a prompt and optional assets.',
      highlightsLabel: 'Wonkerbots.ai features:',
      highlights: [
        'Specialized agent workflows combining LLMs, image/video generation models, tool calling, and task-specific orchestration',
        'Intelligent routing with per-task model selection to balance quality and cost',
        'Retries, caching, and provider fallbacks for reliable generation at scale',
        'Turns user inputs into complete, finished outputs — not just raw model responses',
      ],
      outcome:
        'A production marketplace where a single prompt becomes finished media, powered by reliable multi-model agent infrastructure.',
    },
  },
  {
    title: 'SiteSignal',
    description:
      'A multi-tenant SaaS platform for monitoring and signals — full-stack build across React, Node.js, and PostgreSQL with production-grade reliability.',
    image: '/project/sitesignal.jpeg',
    link: 'https://sitesignal0.vercel.app',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
    ],
    live: 'https://sitesignal0.vercel.app',
    details: true,
    projectDetailsPageSlug: '/projects/sitesignal',
    isWorking: true,
    detailContent: {
      overview:
        'SiteSignal is a multi-tenant SaaS platform I architected and shipped from concept to production, focusing on dependable monitoring and clear, actionable signals.',
      highlightsLabel: 'SiteSignal features:',
      highlights: [
        'Multi-tenant architecture with isolated customer workspaces',
        'Reliable background jobs and scheduling in production infrastructure',
        'REST APIs and PostgreSQL data modeling built for scale',
        'React frontend with a clean, responsive dashboard experience',
      ],
      outcome:
        'A dependable monitoring platform customers rely on in production.',
    },
  },
];
