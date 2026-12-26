import { portfolioIdentity } from '@/config/PortfolioData';
import { Metadata } from 'next';

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

const DEFAULT_TITLE =
  'Waqar Ahmed — Founding Product Engineer & AI Systems Architect';
const DEFAULT_DESCRIPTION =
  '0-to-1 SaaS & AI Systems Engineer. $52K+ combined client MRR across 5,600+ active paying users. Cleared Meta (3 apps), Shopify, and Google production approvals solo.';

export const siteConfig = {
  name: portfolioIdentity.name,
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  url: process.env.NEXT_PUBLIC_URL || 'https://waqaras.vercel.app',
  ogImage: '/meta/opengraph-image.png',
  author: {
    name: portfolioIdentity.name,
    twitter: '@waqar_ships',
    github: 'waqaras1',
    linkedin: 'waqaras',
    email: portfolioIdentity.email,
  },
  keywords: [
    'Waqar Ahmed',
    'Founding Product Engineer',
    'AI Systems Architect',
    '0-to-1 SaaS Engineer',
    'Meta App Review',
    'Shopify App Approval',
    'Google OAuth Verification',
    'Next.js',
    'TypeScript',
    'PostgreSQL',
  ],
};

export const pageMetadata: Record<string, PageMeta> = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords: siteConfig.keywords,
    ogImage: '/meta/hero.png',
    twitterCard: 'summary_large_image',
  },

  '/projects': {
    title: 'Shipped Systems & Case Studies — Waqar Ahmed',
    description:
      'Seven production AI SaaS products engineered from blank repo to paid revenue — $52K+ combined client MRR across 5,600+ active paying users plus founder-built SaaS.',
    keywords: [
      'AI SaaS case studies',
      'Halcrus Ads',
      'CreatorCut',
      'Halcrus Agents',
      'AdsLive',
      'Wonkerbots',
      'BotraAI',
      'ClipsAstra',
    ],
    ogImage: '/meta/projects.png',
    twitterCard: 'summary_large_image',
  },

  '/work-experience': {
    title: 'Experience & Track Record — Waqar Ahmed',
    description:
      'Lead Product Engineer at Outsource Origin LLC ($50K+ MRR AI SaaS), Founding Software Engineer at ONEUPAI SOLUTIONS (Wonkerbots.ai), AYKAYS Digital Agency, and Fiverr Level 2 Engineer with 300+ 5-star reviews.',
    keywords: [
      'Lead Product Engineer',
      'Outsource Origin LLC',
      'Founding Software Engineer',
      'ONEUPAI',
      'Fiverr Level 2',
      'Full Stack Engineer',
    ],
    ogImage: '/meta/work.png',
    twitterCard: 'summary_large_image',
  },

  '/about': {
    title: 'About Waqar Ahmed | Founding Product Engineer',
    description:
      'The story, timeline, and engineering principles behind $52K+ client SaaS MRR at Outsource Origin LLC and ONEUPAI, 300+ five star Fiverr deliveries, Meta/Shopify/Google approvals, and BSCS at SZABIST.',
    keywords: [
      'About Waqar Ahmed',
      'Founding Product Engineer',
      'SZABIST BSCS',
      '0-to-1 SaaS Engineer',
      'AI Systems Architect',
    ],
    ogImage: '/portrait.jpg',
    twitterCard: 'summary_large_image',
  },

  '/contact': {
    title: 'Contact & Scoping — Waqar Ahmed',
    description:
      'Book a 15-minute scoping call or send a direct message for remote founding engineering roles and 0-to-1 SaaS + Tier-1 API approval builds.',
    keywords: [
      'hire founding engineer',
      '0-to-1 SaaS engineer',
      'Meta App Review engineer',
      'contact Waqar Ahmed',
    ],
    ogImage: '/photo.png',
    twitterCard: 'summary',
  },

  '/resume': {
    title: 'Resume — Waqar Ahmed',
    description:
      'Curriculum vitae for Waqar Ahmed — Founding Product Engineer & AI Systems Architect. View online or download PDF.',
    keywords: [
      'Waqar Ahmed resume',
      'Founding Product Engineer CV',
      'AI Systems Architect resume',
    ],
    ogImage: '/meta/resume.png',
    twitterCard: 'summary',
  },
};

export function getPageMetadata(pathname: string): PageMeta {
  return pageMetadata[pathname] || pageMetadata['/'];
}

export function generateMetadata(pathname: string): Metadata {
  const pageMeta = getPageMetadata(pathname);

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords?.join(', '),
    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    openGraph: {
      type: 'website',
      url: `${siteConfig.url}${pathname}`,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      images: [
        {
          url: pageMeta.ogImage || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },
    twitter: {
      card: pageMeta.twitterCard || 'summary_large_image',
      title: pageMeta.title,
      description: pageMeta.description,
      site: siteConfig.author.twitter,
      creator: siteConfig.author.twitter,
      images: [pageMeta.ogImage || siteConfig.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `${siteConfig.url}${pathname}`,
    },
  };
}
