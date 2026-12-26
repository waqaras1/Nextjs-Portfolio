import type { BrandApprovalKey } from '@/components/common/BrandLogos';

export type SocialPlatformId =
  | 'github'
  | 'linkedin'
  | 'x'
  | 'email'
  | 'whatsapp';

export interface SocialLinkItem {
  id: SocialPlatformId;
  label: string;
  handle: string;
  href: string;
}

export interface PortfolioIdentity {
  name: string;
  wordmark: string;
  roleTitle: string;
  identityLine: string;
  locationAndAvailability: string;
  availabilityBadge: string;
  avatar: string;
  email: string;
  calUrl: string;
  resumeUrl: string;
  resumeFilename: string;
  heroSubheadline: string;
  socials: SocialLinkItem[];
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export type ApprovalPlatformId = 'meta' | 'shopify' | 'google';

export interface PlatformApproval {
  id: ApprovalPlatformId;
  platform: string;
  badge: string;
  status: string;
  appsLine: string;
  apps: string[];
  summary: string;
  scopes: string[];
  extraScopesLabel?: string;
}

export interface CaseStudyHighlight {
  label: string;
  value: string;
}

export interface ProductCaseStudy {
  summary: string;
  challenge: string;
  architecture: string[];
  impact: string[];
  highlights: CaseStudyHighlight[];
}

export interface ShippedProduct {
  slug: string;
  name: string;
  tagline: string;
  shortLine: string;
  headlineMetric: string;
  ledgerMetric: string;
  category: 'client' | 'founder';
  clientName?: string;
  role: string;
  liveUrl: string;
  domain: string;
  image?: string;
  imagePosition?: 'top' | 'center';
  metrics: string[];
  approvals?: string[];
  approvalBrands?: BrandApprovalKey[];
  stack: string[];
  previewSystemLabel: string;
  previewStats: CaseStudyHighlight[];
  caseStudy: ProductCaseStudy;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  shortPeriod: string;
  location: string;
  type: string;
  logo?: string;
  logoVariant?: 'square-cover' | 'mark-left';
  monogram?: string;
  outcomeLine: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface VerifiedEndorsement {
  name: string;
  role: string;
  isFiverr?: boolean;
  quote: string;
}

export interface EducationEntry {
  institution: string;
  fullName: string;
  degree: string;
  period: string;
  logo: string;
}

export interface AboutMilestone {
  year: string;
  organization: string;
  brand: 'szabist' | 'fiverr' | 'aykays' | 'oneupai' | 'outsource-origin';
  title: string;
  detail: string;
}

export interface AboutPrinciple {
  index: string;
  statement: string;
  detail: string;
}

export interface AboutQuickFact {
  label: string;
  value: string;
}

export interface AboutData {
  headlinePrefix: string;
  headlineItalic: string;
  journeyMilestones: AboutMilestone[];
  principles: AboutPrinciple[];
  quickFacts: AboutQuickFact[];
}

export type CapabilityIconId = 'systems' | 'approvals' | 'infra';

export interface CapabilityPillar {
  id: CapabilityIconId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  stack: string[];
}

export interface EngagementTrack {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  primary?: boolean;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const navLinks: NavLinkItem[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const portfolioIdentity: PortfolioIdentity = {
  name: 'Waqar Ahmed',
  wordmark: 'Waqar Ahmed',
  roleTitle: 'Founding Product Engineer & AI Systems Architect',
  identityLine:
    'Waqar Ahmed — Founding Product Engineer · Remote & US / CA / UK Relocation',
  locationAndAvailability:
    'Global Remote & Onsite Relocation with Visa Sponsorship (USA, Canada, UK) · Select 0-to-1 Builds',
  availabilityBadge: 'Open to Remote & US / CA / UK Relocation',
  avatar: '/portrait.jpg',
  email: 'waqaras.dev@gmail.com',
  calUrl: 'https://cal.com/waqaras1/quick-call',
  resumeUrl: '/resume/Waqar_Ahmed_Resume_2026.pdf',
  resumeFilename: 'Waqar_Ahmed_Resume_2026.pdf',
  heroSubheadline:
    'Full-stack architecture, VPS scale, and Meta, Shopify & Google production approvals, shipped for 5,600+ paying users.',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@waqaras1',
      href: 'https://github.com/waqaras1',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/waqaras',
      href: 'https://www.linkedin.com/in/waqaras',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@waqar_ships',
      href: 'https://x.com/waqar_ships',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'waqaras.dev@gmail.com',
      href: 'mailto:waqaras.dev@gmail.com',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+92 335 301 5026',
      href: 'https://wa.me/923353015026',
    },
  ],
};

export const proofMetrics: ProofMetric[] = [
  {
    value: '$52K+',
    label: 'Client SaaS MRR',
    detail: 'End-to-end 0-to-1 products live in production',
  },
  {
    value: '5,600+',
    label: 'Active paying users',
    detail: 'Zero-trial paid SaaS customer bases',
  },
  {
    value: '300+',
    label: '5-star deliveries',
    detail: 'Fiverr Level 2 · 100% delivery record',
  },
];

export const platformApprovals: PlatformApproval[] = [
  {
    id: 'meta',
    platform: 'Meta App Review',
    badge: '3 Production Apps Approved',
    status: 'Production Approved',
    appsLine: '3 Live Apps: Halcrus Ads · Halcrus Agents · AdsLive',
    apps: ['Halcrus Ads', 'Halcrus Agents', 'AdsLive'],
    summary:
      'Cleared up to 16 restricted production permissions (including ads_read) end-to-end — handling all screencasts, data-use compliance, and revision cycles solo.',
    scopes: [
      'Marketing API Access Tier',
      'ads_management',
      'business_management',
      'instagram_content_publish',
      'pages_messaging',
    ],
    extraScopesLabel: '+11 more',
  },
  {
    id: 'shopify',
    platform: 'Shopify App Approval',
    badge: 'Production Storefront & Commerce AI',
    status: 'Production Approved',
    appsLine: '1 Live App: Halcrus Agents',
    apps: ['Halcrus Agents'],
    summary:
      'Approved production OAuth and Storefront/Admin API integration for automated AI product-image regeneration, storefront audits, and SEO updates.',
    scopes: ['Storefront & Admin API', 'AI Image Sync', 'SEO Automation'],
  },
  {
    id: 'google',
    platform: 'Google OAuth Verification',
    badge: 'Restricted Calendar & Meet Scopes',
    status: 'Production Approved',
    appsLine: '1 Live App: BotraAI',
    apps: ['BotraAI'],
    summary:
      'Cleared Google production OAuth review for real-time calendar availability checks and native Google Meet booking without third-party middleware.',
    scopes: ['calendar.events', 'Google Meet OAuth', 'Real-Time Slots'],
  },
];

export const clientProducts: ShippedProduct[] = [
  {
    slug: 'halcrus-ads',
    name: 'Halcrus Ads',
    tagline:
      'Autonomous Meta Ads specialist AI agent that continuously audits live ad spend, detects budget bleed, and surfaces guardrailed campaign optimizations.',
    shortLine: 'Autonomous Meta Ads AI agent cutting wasted spend.',
    headlineMetric: '$20K+ MRR',
    ledgerMetric: '$20K+ MRR · 2,000+ users',
    category: 'client',
    clientName: 'Outsource Origin LLC',
    role: 'Lead Product Engineer at Outsource Origin LLC · 0-to-1 Build & Meta Approval',
    liveUrl: 'https://ads.halcrus.ai/login',
    domain: 'ads.halcrus.ai',
    metrics: ['$20K+ MRR', '2,000+ Users', 'Meta Approved'],
    approvals: ['Meta App Review'],
    approvalBrands: ['meta'],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Meta Marketing API',
    ],
    previewSystemLabel: 'AUTONOMOUS AD AUDIT ENGINE',
    previewStats: [
      { label: 'Monthly Revenue', value: '$20K+ MRR' },
      { label: 'Paying Accounts', value: '2,000+' },
      { label: 'Compliance', value: 'Meta Approved' },
    ],
    caseStudy: {
      summary:
        'Engineered Halcrus Ads from initial repository and VPS provisioning through production Meta App Review, scaling the platform to $20K+ MRR across 2,000+ paying advertisers.',
      challenge:
        'Performance marketers burn thousands weekly on fatigued creatives, misaligned bidding rules, and silent ad-set decay. Building an autonomous auditing agent required high-frequency Meta Marketing API ingestion without breaching rate limits, plus clearing Meta production access for restricted advertising scopes.',
      architecture: [
        'Architected a multi-tenant Meta Marketing API ingestion layer with token refresh orchestration, per-ad-account rate-limit budgets, and Redis-backed sync queues.',
        'Built an autonomous anomaly-detection and spend-audit agent that inspects campaign, ad-set, and creative telemetry to flag CPA spikes and budget waste before spend compounds.',
        'Implemented isolated client workspaces with encrypted OAuth credential storage, role-aware audit logs, and idempotent Stripe subscription webhooks.',
        'Owned the complete Meta App Review submission solo — recording reviewer screencasts, verifying business data-use compliance, and clearing production ads_management, ads_read, and business_management access.',
      ],
      impact: [
        'Scaled to $20K+ recurring monthly revenue with 2,000+ active paying users.',
        'Cleared Tier-1 Meta App Review production permissions end-to-end without external agencies.',
        'Eliminated manual daily account audits by surfacing prioritized spend-protection actions automatically.',
      ],
      highlights: [
        { label: 'Monthly Revenue', value: '$20K+ MRR' },
        { label: 'Active Paying Users', value: '2,000+' },
        { label: 'Platform Approval', value: 'Meta App Review' },
      ],
    },
  },
  {
    slug: 'creatorcut',
    name: 'CreatorCut',
    tagline:
      'AI video clipping and repurposing pipeline with automated viral hook scoring, frame-accurate captions, a built-in browser editor, and 1-click social publishing.',
    shortLine: 'AI long-to-short video repurposing & publishing pipeline.',
    headlineMetric: '$15K+ MRR',
    ledgerMetric: '$15K+ MRR · 2,000+ users',
    category: 'client',
    clientName: 'Outsource Origin LLC',
    role: 'Lead Product Engineer at Outsource Origin LLC · 0-to-1 Media Pipeline',
    liveUrl: 'https://creatorcut.ai/fe-launch',
    domain: 'creatorcut.ai',
    metrics: ['$15K+ MRR', '2,000+ Users'],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'FFmpeg',
      'Cloudflare R2',
    ],
    previewSystemLabel: 'VIRAL CLIPPING & RENDER PIPELINE',
    previewStats: [
      { label: 'Monthly Revenue', value: '$15K+ MRR' },
      { label: 'Paying Creators', value: '2,000+' },
      { label: 'Media Engine', value: 'FFmpeg + R2' },
    ],
    caseStudy: {
      summary:
        'Built the complete video ingestion, AI clip scoring, browser timeline editor, and 1-click social publishing stack powering 2,000+ paying creators at $15K+ MRR.',
      challenge:
        'Long-form video repurposing breaks standard serverless architectures: multi-gigabyte uploads, transcription latency, FFmpeg transcoding spikes, and styled subtitle burns will crash naive HTTP handlers and explode cloud egress costs.',
      architecture: [
        'Designed an asynchronous FFmpeg worker architecture orchestrated via Redis job queues on dedicated VPS compute with automatic retries and progress streaming.',
        'Engineered transcript diarization and LLM-driven viral hook scoring that segments long-form videos into ranked short-form candidates with frame-accurate word timestamps.',
        'Built an interactive browser clip editor supporting caption style presets, trim adjustments, and burned-in subtitle exports stored on zero-egress Cloudflare R2.',
        'Integrated 1-click multi-platform publishing pipelines with scheduled queue execution and resilient OAuth token recovery.',
      ],
      impact: [
        'Reached $15K+ MRR with 2,000+ active paying creators on zero-trial paid plans.',
        'Reduced per-render infrastructure overhead through dedicated VPS FFmpeg workers and Cloudflare R2 storage.',
        'Compressed hours of manual editing and social posting into a single automated workflow.',
      ],
      highlights: [
        { label: 'Monthly Revenue', value: '$15K+ MRR' },
        { label: 'Active Paying Users', value: '2,000+' },
        { label: 'Core Engine', value: 'FFmpeg + R2' },
      ],
    },
  },
  {
    slug: 'halcrus-agents',
    name: 'Halcrus Agents',
    tagline:
      'Multi-agent marketing and Shopify AI workspace for automated product-image regeneration, storefront audits, SEO updates, and 6-platform publishing.',
    shortLine: 'Multi-agent marketing & Shopify AI workspace for 1,000+ users.',
    headlineMetric: '$10K+ MRR',
    ledgerMetric: '$10K+ MRR · 1,000+ users',
    category: 'client',
    clientName: 'Outsource Origin LLC',
    role: 'Lead Product Engineer at Outsource Origin LLC · Meta & Shopify Approvals',
    liveUrl: 'https://halcrus.ai/',
    domain: 'halcrus.ai',
    image: '/project/halcrus-agents.jpg',
    imagePosition: 'center',
    metrics: ['$10K+ MRR', '1,000+ Users', 'Meta + Shopify'],
    approvals: ['Meta App Review', 'Shopify Approved'],
    approvalBrands: ['meta', 'shopify'],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Shopify API',
      'Meta Graph API',
    ],
    previewSystemLabel: 'MULTI-AGENT COMMERCE WORKSPACE',
    previewStats: [
      { label: 'Monthly Revenue', value: '$10K+ MRR' },
      { label: 'Paying Teams', value: '1,000+' },
      { label: 'Approvals', value: 'Meta + Shopify' },
    ],
    caseStudy: {
      summary:
        'Architected a dual-approved multi-agent commerce workspace integrating Shopify Admin/Storefront APIs and 6-platform social publishing, growing to $10K+ MRR and 1,000+ users.',
      challenge:
        'E-commerce brands juggle disconnected tools for product photography, storefront SEO audits, and cross-channel publishing — and shipping a unified platform requires clearing both Shopify App Store security checks and Meta production permissions.',
      architecture: [
        'Built specialized agent workflows covering AI product-image regeneration, structured storefront SEO audits, and automated catalog metadata updates via Shopify Admin & Storefront APIs.',
        'Engineered a 6-platform content publishing scheduler with retry-safe background queues, asset formatting per network, and unified OAuth connection management.',
        'Implemented multi-tenant brand memory and workspace isolation backed by PostgreSQL so generated imagery and copy stay consistent across catalogs.',
        'Completed both Shopify App Approval and Meta App Review (including instagram_content_publish and pages_messaging) directly through production compliance.',
      ],
      impact: [
        'Scaled to $10K+ MRR across 1,000+ active paying merchants and marketing operators.',
        'Secured dual Tier-1 platform approvals across both Meta and Shopify production ecosystems.',
        'Consolidated image generation, SEO hygiene, and 6-channel distribution inside a single workspace.',
      ],
      highlights: [
        { label: 'Monthly Revenue', value: '$10K+ MRR' },
        { label: 'Active Paying Users', value: '1,000+' },
        { label: 'Approvals Cleared', value: 'Meta + Shopify' },
      ],
    },
  },
  {
    slug: 'adslive',
    name: 'AdsLive',
    tagline:
      'Conversational "ChatGPT for Meta Ads" AI employee enabling teams to draft, launch, inspect, and optimize Meta campaigns through natural language.',
    shortLine: 'Conversational ChatGPT-style manager for Meta Ads.',
    headlineMetric: '$5K+ MRR',
    ledgerMetric: '$5K+ MRR · 500+ users',
    category: 'client',
    clientName: 'Outsource Origin LLC',
    role: 'Lead Product Engineer at Outsource Origin LLC · 0-to-1 Build & Meta Approval',
    liveUrl: 'https://adslive.org',
    domain: 'adslive.org',
    metrics: ['$5K+ MRR', '500+ Users', 'Meta Approved'],
    approvals: ['Meta App Review'],
    approvalBrands: ['meta'],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Meta Marketing API',
      'LLM Tool Calling',
    ],
    previewSystemLabel: 'CONVERSATIONAL AD EXECUTION',
    previewStats: [
      { label: 'Monthly Revenue', value: '$5K+ MRR' },
      { label: 'Paying Users', value: '500+' },
      { label: 'Compliance', value: 'Meta Approved' },
    ],
    caseStudy: {
      summary:
        'Shipped a conversational Meta Ads AI employee from blank repo to $5K+ MRR and 500+ paying users, backed by production Meta Marketing API approval.',
      challenge:
        'Giving an LLM write access to real advertising budgets is dangerous without deterministic guardrails. Every campaign creation, targeting change, and budget adjustment required strict schema validation, preview confirmation, and production Meta approval.',
      architecture: [
        'Designed a structured LLM tool-calling runtime that translates natural language campaign briefs into validated Meta Marketing API payloads with explicit spend-confirmation checkpoints.',
        'Built real-time streaming chat sessions linked to live ad-account state so operators can inspect ROAS, pause underperforming ad sets, and launch variations in seconds.',
        'Engineered deterministic error recovery for Meta Graph API validation responses, turning opaque error codes into guided next-step prompts.',
        'Led the Meta App Review audit end-to-end, clearing restricted advertising permissions for live multi-tenant customer accounts.',
      ],
      impact: [
        'Grew to $5K+ MRR with 500+ paying advertisers launching live Meta campaigns conversationally.',
        'Cleared Meta App Review production scopes solo, unlocking self-serve customer onboarding.',
        'Prevented unintended budget execution via human-in-the-loop tool confirmation guardrails.',
      ],
      highlights: [
        { label: 'Monthly Revenue', value: '$5K+ MRR' },
        { label: 'Active Paying Users', value: '500+' },
        { label: 'Platform Approval', value: 'Meta App Review' },
      ],
    },
  },
  {
    slug: 'wonkerbots',
    name: 'Wonkerbots',
    tagline:
      'Production AI chatbot and multi-agent workflow automation platform turning prompts and brand assets into finished media and automated business outputs.',
    shortLine: 'Multi-agent AI chatbot & workflow automation platform.',
    headlineMetric: '$2K+ MRR',
    ledgerMetric: '$2K+ MRR · 100+ users',
    category: 'client',
    clientName: 'ONEUPAI SOLUTIONS, INC.',
    role: 'Founding Software Engineer at ONEUPAI',
    liveUrl: 'https://wonkerbots.ai',
    domain: 'wonkerbots.ai',
    image: '/project/wonkerbots-showcase.jpg',
    imagePosition: 'center',
    metrics: ['$2K+ MRR', '100+ Users'],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Multi-Model AI',
    ],
    previewSystemLabel: 'MULTI-AGENT WORKFLOW PLATFORM',
    previewStats: [
      { label: 'Monthly Revenue', value: '$2K+ MRR' },
      { label: 'Paying Users', value: '100+' },
      { label: 'Architecture', value: 'Multi-Agent' },
    ],
    caseStudy: {
      summary:
        'Engineered a multi-agent AI chatbot and workflow automation marketplace supporting 15+ specialized pipelines across video, 3D, UGC, and conversational workflows at $2K+ MRR.',
      challenge:
        'Orchestrating heterogeneous generative models across text, image, and video providers causes brittle timeouts, unpredictable token costs, and broken user states without unified routing and durable job tracking.',
      architecture: [
        'Architected a modular multi-agent execution layer with per-task model routing, provider fallback policies, and response caching to balance output quality against inference cost.',
        'Built durable asynchronous task pipelines with webhook reconciliation so long-running media and workflow agents deliver completed outputs reliably.',
        'Delivered full multi-tenant SaaS infrastructure including workspace billing, usage metering, credit ledgers, and responsive streaming interfaces.',
      ],
      impact: [
        'Launched into production at $2K+ MRR with 100+ active paying subscribers.',
        'Unified 15+ specialized AI workflows under one consistent orchestration and metering backbone.',
        'Maintained resilient generation throughput despite upstream third-party model latency.',
      ],
      highlights: [
        { label: 'Monthly Revenue', value: '$2K+ MRR' },
        { label: 'Active Paying Users', value: '100+' },
        { label: 'Agent Workflows', value: '15+ Live' },
      ],
    },
  },
];

export const founderProducts: ShippedProduct[] = [
  {
    slug: 'botraai',
    name: 'BotraAI',
    tagline:
      'Website AI booking and support agent with OpenAI/Claude/Gemini routing, AES-256-GCM BYOK vault, isolated workspaces, two-way Gmail/Outlook handoff, and real-time host-site theme matching.',
    shortLine: 'Website AI booking & support agent with BYOK vault.',
    headlineMetric: 'Google Verified',
    ledgerMetric: 'Google Verified · Multi-LLM + BYOK',
    category: 'founder',
    role: 'Founder & Sole Engineer · Google OAuth Verified',
    liveUrl: 'https://botraai.com',
    domain: 'botraai.com',
    image: '/project/botraai-showcase.jpg',
    imagePosition: 'center',
    metrics: ['Google Verified', 'Multi-LLM + BYOK', 'AES-256-GCM'],
    approvals: ['Google OAuth Verified'],
    approvalBrands: ['google'],
    stack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Google OAuth',
    ],
    previewSystemLabel: 'MULTI-LLM SUPPORT & BOOKING AGENT',
    previewStats: [
      { label: 'Verification', value: 'Google OAuth' },
      { label: 'Key Security', value: 'AES-256-GCM' },
      { label: 'Providers', value: 'OpenAI · Claude · Gemini' },
    ],
    caseStudy: {
      summary:
        'Founded, architected, and launched BotraAI solo — an enterprise-ready website AI booking and support platform with Multi-LLM routing, encrypted BYOK key management, and Google-verified Calendar/Meet booking.',
      challenge:
        'Most website chat widgets lock customers into a single LLM markup, clash visually with the host site, and rely on clunky third-party scheduling links. Solving this required native Google OAuth verification for restricted calendar scopes, hardened BYOK encryption, and two-way human email escalation.',
      architecture: [
        'Engineered a provider-agnostic Multi-LLM router supporting OpenAI, Claude, and Gemini alongside an AES-256-GCM encrypted BYOK key vault with per-workspace isolation.',
        'Built the complete RAG ingestion pipeline — website crawling, PDF/document chunking, vector embeddings, and grounded streaming responses embedded via a lightweight script.',
        'Cleared Google production OAuth verification for restricted calendar.events scopes, powering real-time availability checks and native Google Meet booking without middleware.',
        'Implemented two-way Gmail and Outlook human handoff threads plus real-time DOM theme sampling so the embedded widget automatically matches the host site palette.',
      ],
      impact: [
        'Cleared Google restricted OAuth production verification solo on the first audit cycle.',
        'Eliminated third-party scheduling redirects by booking live Google Meet appointments directly inside chat.',
        'Delivered enterprise key sovereignty via AES-256-GCM BYOK encryption and tenant-isolated workspaces.',
      ],
      highlights: [
        { label: 'Platform Approval', value: 'Google Verified' },
        { label: 'Security Vault', value: 'AES-256-GCM BYOK' },
        { label: 'Model Routing', value: 'OpenAI · Claude · Gemini' },
      ],
    },
  },
  {
    slug: 'clipsastra',
    name: 'ClipsAstra',
    tagline:
      'AI long-form-to-short-form video repurposing SaaS built end-to-end on Next.js, PostgreSQL, dedicated FFmpeg workers, and Cloudflare R2.',
    shortLine: 'AI long-form-to-short video clipping & captioning SaaS.',
    headlineMetric: 'Live SaaS',
    ledgerMetric: 'FFmpeg + Cloudflare R2 · Live SaaS',
    category: 'founder',
    role: 'Founder & Sole Engineer · Full-Stack Media SaaS',
    liveUrl: 'https://clipsastra.com',
    domain: 'clipsastra.com',
    image: '/project/clipsastra-showcase.jpg',
    imagePosition: 'center',
    metrics: ['Live SaaS', 'FFmpeg Pipeline', 'Cloudflare R2'],
    stack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'FFmpeg',
      'Cloudflare R2',
      'Docker',
    ],
    previewSystemLabel: 'FFMPEG + R2 SHORT-FORM ENGINE',
    previewStats: [
      { label: 'Status', value: 'Live SaaS' },
      { label: 'Compute', value: 'FFmpeg Workers' },
      { label: 'Object Storage', value: 'Cloudflare R2' },
    ],
    caseStudy: {
      summary:
        'Designed, engineered, and deployed ClipsAstra as a founder-built AI video repurposing SaaS converting long-form recordings into ready-to-post vertical shorts.',
      challenge:
        'Delivering predictable unit economics in video SaaS demands avoiding expensive managed transcoding markups and S3 egress fees while keeping render latency fast and deterministic under concurrent user uploads.',
      architecture: [
        'Architected a Next.js + PostgreSQL control plane decoupled from containerized FFmpeg rendering workers running on tuned VPS infrastructure.',
        'Implemented direct multipart uploads and signed zero-egress media delivery through Cloudflare R2, slashing video bandwidth costs.',
        'Built AI moment detection, automated vertical aspect-ratio reframing, and synchronized subtitle burn-in pipelines with durable job state tracking.',
        'Owned deployment automation, SSL/reverse-proxy hardening, monitoring, and full subscription billing end-to-end.',
      ],
      impact: [
        'Shipped a live production video SaaS with full vertical ownership from frontend UI to FFmpeg VPS compute.',
        'Minimized marginal media delivery cost via Cloudflare R2 zero-egress object storage.',
        'Established a reusable, fault-tolerant rendering pipeline capable of handling concurrent long-form jobs.',
      ],
      highlights: [
        { label: 'Product Status', value: 'Live Production' },
        { label: 'Rendering Engine', value: 'FFmpeg Workers' },
        { label: 'Media Storage', value: 'Cloudflare R2' },
      ],
    },
  },
];

export const allProducts: ShippedProduct[] = [
  ...clientProducts,
  ...founderProducts,
];

/** Ordered visual gallery items for the homepage (4 products with real visuals) */
export const galleryProducts: ShippedProduct[] = [
  clientProducts.find((p) => p.slug === 'halcrus-agents')!,
  founderProducts.find((p) => p.slug === 'botraai')!,
  founderProducts.find((p) => p.slug === 'clipsastra')!,
  clientProducts.find((p) => p.slug === 'wonkerbots')!,
];

/** Additional client systems without screenshots ($40K+ combined MRR hairline index) */
export const ledgerProducts: ShippedProduct[] = [
  clientProducts.find((p) => p.slug === 'halcrus-ads')!,
  clientProducts.find((p) => p.slug === 'creatorcut')!,
  clientProducts.find((p) => p.slug === 'adslive')!,
];

export function getProductBySlug(slug: string): ShippedProduct | undefined {
  return allProducts.find((product) => product.slug === slug);
}

export function getAdjacentProducts(slug: string): {
  previous: ShippedProduct | null;
  next: ShippedProduct | null;
} {
  const index = allProducts.findIndex((product) => product.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? allProducts[index - 1] : null,
    next: index < allProducts.length - 1 ? allProducts[index + 1] : null,
  };
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'outsource-origin',
    company: 'Outsource Origin LLC',
    role: 'Lead Product Engineer',
    period: 'Sep 2026 – Present',
    shortPeriod: 'Sep 2026 – Present',
    location: 'Remote',
    type: 'Full-Time',
    logo: '/company/outsource-origin.png',
    logoVariant: 'mark-left',
    outcomeLine:
      'Engineered Halcrus Ads, CreatorCut, Halcrus Agents, and AdsLive ($50K+ combined MRR) and cleared Meta and Shopify production approvals.',
    summary:
      'Lead Product Engineer owning architecture, scaling, infrastructure, and Tier-1 platform approvals across four live revenue-generating AI SaaS platforms.',
    highlights: [
      'Finished and scaled Halcrus Ads ($20K+ MRR), CreatorCut ($15K+ MRR), Halcrus Agents ($10K+ MRR), and AdsLive ($5K+ MRR) past $50K+ combined MRR and 5,500+ active paying users.',
      'Cleared Meta App Review across three production apps (up to 16 restricted scopes including Marketing API and Ads Management) and Shopify Storefront/Admin API approval solo.',
      'Owned full-stack Next.js, TypeScript, Node.js, PostgreSQL, Redis, FFmpeg worker pipelines, and hardened Linux VPS deployments.',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Meta API',
      'Shopify API',
      'FFmpeg',
    ],
  },
  {
    id: 'oneupai',
    company: 'ONEUPAI SOLUTIONS, INC.',
    role: 'Founding Software Engineer',
    period: 'Oct 2025 – Jul 2026',
    shortPeriod: 'Oct 2025 – Jul 2026',
    location: 'Orlando, FL · Remote',
    type: 'Full-Time',
    logo: '/company/oneupai.png',
    outcomeLine:
      'First engineer. Built and shipped Wonkerbots.ai ($2K+ MRR, 100+ users) from blank repo to production.',
    summary:
      'First engineering hire partnering directly with the founder to build, deploy, and scale Wonkerbots.ai from blank repository to paying customers.',
    highlights: [
      'Built and shipped Wonkerbots.ai ($2K+ MRR, 100+ paying users) end-to-end across Next.js, TypeScript, Node.js, PostgreSQL, and Redis.',
      'Architected multi-agent AI workflow pipelines with durable async webhooks, provider fallbacks, and credit-metered Stripe billing.',
      'Owned technical direction from database modeling and VPS deployment through production customer releases.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'aykays',
    company: 'AYKAYS Digital Agency',
    role: 'Full Stack Developer',
    period: 'Jul 2025 – Sep 2025',
    shortPeriod: 'Jul 2025 – Sep 2025',
    location: 'Karachi · Hybrid',
    type: 'Full-Time',
    logo: '/company/aykays.png',
    outcomeLine:
      'Shipped production Next.js, TypeScript, and PostgreSQL web apps ahead of schedule.',
    summary:
      'Delivered client-facing full-stack web applications across Next.js, TypeScript, Node.js, and PostgreSQL inside an Agile engineering team.',
    highlights: [
      'Shipped production frontend interfaces, REST APIs, and relational schemas ahead of sprint schedules with zero hand-holding.',
      'Partnered directly with founders and leads to diagnose performance bottlenecks and harden codebase maintainability.',
      'Translated ambiguous client product specs into reliable, tested production releases across multiple concurrent engagements.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'fiverr',
    company: 'Fiverr',
    role: 'Freelance Full Stack Engineer (Level 2)',
    period: 'Jan 2023 – Jun 2025',
    shortPeriod: 'Jan 2023 – Jun 2025',
    location: 'Remote',
    type: 'Independent',
    logo: '/company/fiverr.png',
    outcomeLine:
      'Delivered 300+ client orders with a 5-star rating and 100% completion rate.',
    summary:
      'Delivered 300+ full-stack software projects for global clients with a 5-star rating and 100% completion rate.',
    highlights: [
      'Built custom SaaS MVPs, API integrations, dashboards, and backend performance turnarounds across React, Node.js, PostgreSQL, and MongoDB.',
      'Maintained a 5.0-star rating across 300+ completed orders, earning Level 2 Seller status through repeatable execution.',
      'Rescued legacy and AI-generated codebases under tight timelines with clean architecture and clear client handoffs.',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'MongoDB'],
  },
];

export const education: EducationEntry = {
  institution: 'SZABIST',
  fullName:
    'Shaheed Zulfikar Ali Bhutto Institute of Science and Technology',
  degree: 'B.S. Computer Science (BSCS)',
  period: '2022 — 2026',
  logo: '/szabist.png',
};

/* Preserved verified authentic employer & Fiverr endorsements, tightened for editorial scan */
export const verifiedEndorsements: VerifiedEndorsement[] = [
  {
    name: 'Nick Zarzycki',
    role: 'CEO, ONEUPAI',
    quote:
      'Waqar was our first engineer and built the company’s technical foundation from scratch. He was our engineering team before we had one.',
  },
  {
    name: 'Arsal Khan',
    role: 'CEO, AYKAYS',
    quote:
      'One of our most dependable engineers — shipped polished full-stack features ahead of schedule and never once needed hand-holding.',
  },
  {
    name: 'James A.',
    role: 'Fiverr Client',
    isFiverr: true,
    quote:
      'Untangled a codebase he had never seen within hours and left everything cleaner and more stable. Fast, clear, and honest throughout.',
  },
];

export const capabilityPillars: CapabilityPillar[] = [
  {
    id: 'systems',
    index: '01',
    title: '0-to-1 SaaS & AI Systems',
    subtitle: 'Product Architecture & Intelligence',
    description:
      'Complete vertical product engineering from data modeling and multi-tenant isolation to deterministic AI agent orchestration and Stripe billing.',
    items: [
      'Multi-LLM orchestration across OpenAI, Claude, and Gemini',
      'Production RAG ingestion, vector retrieval, and streaming UX',
      'AES-256-GCM BYOK key vaults and tenant-isolated workspaces',
      'Idempotent Stripe subscriptions, metering, and webhook pipelines',
    ],
    stack: ['OpenAI', 'Claude', 'Gemini', 'RAG', 'AES-256-GCM', 'Stripe'],
  },
  {
    id: 'approvals',
    index: '02',
    title: 'Platform Approvals & Compliance',
    subtitle: 'Tier-1 API & OAuth Verification',
    description:
      'Solo end-to-end ownership of restricted API audits, screencast evidence, privacy architecture, and revision cycles that stall most teams.',
    items: [
      'Meta Marketing & Graph API approvals (up to 16 restricted scopes)',
      'Shopify Storefront & Admin API OAuth and App Store readiness',
      'Google restricted OAuth verification for Calendar & Google Meet',
      'Production token lifecycle management and rate-limit budgeting',
    ],
    stack: ['Meta API', 'Shopify API', 'Google OAuth', 'Webhooks', 'OAuth 2.0'],
  },
  {
    id: 'infra',
    index: '03',
    title: 'Production Scale & VPS Ops',
    subtitle: 'Infrastructure, Media & Reliability',
    description:
      'Pragmatic, cost-controlled deployment pipelines spanning relational databases, async media workers, object storage, and hardened cloud servers.',
    items: [
      'Type-safe full-stack systems in Next.js, TypeScript, and Node.js',
      'PostgreSQL / Neon schema design, indexing, and Redis job queues',
      'Containerized FFmpeg workers and zero-egress Cloudflare R2 pipelines',
      'Linux VPS hardening, reverse proxies, and automated CI/CD releases',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Cloudflare R2',
    ],
  },
];

export const engagementTracks: EngagementTrack[] = [
  {
    id: 'founding-roles',
    eyebrow: 'FULL-TIME · US / EU REMOTE',
    title: 'Remote Founding & Senior Product Roles',
    description:
      'Joining high-velocity AI and SaaS teams as Founding or Senior Full-Stack Engineer to own core architecture, customer-facing systems, and zero-drama shipping.',
    deliverables: [
      'Direct founder/CTO alignment with end-to-end vertical ownership',
      'Production AI orchestration, multi-tenant APIs, and infra reliability',
      'Immediate velocity with proven startup and solo-founding track record',
    ],
    ctaLabel: 'View Resume',
    ctaHref: '/resume',
    external: false,
    primary: false,
  },
  {
    id: 'zero-to-one-builds',
    eyebrow: 'SELECT CLIENT ENGAGEMENTS',
    title: '0-to-1 MVP & Platform Approval Builds',
    description:
      'High-ownership 0-to-1 product builds for funded founders and operators who need a commercial SaaS shipped, deployed on VPS infrastructure, and cleared through Meta, Shopify, or Google review.',
    deliverables: [
      'Blank repo to deployed, billing-ready production SaaS in weeks',
      'Solo ownership of Meta, Shopify, and Google OAuth approval audits',
      'Clean, maintainable TypeScript codebase ready for internal handoff',
    ],
    ctaLabel: 'Book a 15-Min Call',
    ctaHref: 'https://cal.com/waqaras1/quick-call',
    external: true,
    primary: true,
  },
];

export const aboutData: AboutData = {
  headlinePrefix: 'The builder behind',
  headlineItalic: 'the systems.',
  journeyMilestones: [
    {
      year: '2022 to 2026',
      organization: 'SZABIST',
      brand: 'szabist',
      title: 'B.S. Computer Science',
      detail:
        'Earned my BSCS while shipping live production web and AI software for international clients.',
    },
    {
      year: '2023 to 2025',
      organization: 'Fiverr',
      brand: 'fiverr',
      title: '300+ five star deliveries as a Level 2 Seller',
      detail:
        'Maintained a 100% completion rate rescuing broken codebases and building custom apps from scratch.',
    },
    {
      year: 'Jul to Sep 2025',
      organization: 'AYKAYS',
      brand: 'aykays',
      title: 'Full Stack Developer shipping client web apps',
      detail:
        'Delivered production Next.js, TypeScript, and PostgreSQL web applications ahead of sprint schedules.',
    },
    {
      year: 'Oct 2025 to Jul 2026',
      organization: 'ONEUPAI',
      brand: 'oneupai',
      title: 'Founding Engineer. Built Wonkerbots.ai from scratch.',
      detail:
        'First engineering hire, taking Wonkerbots.ai from an empty repo to $2K+ MRR and 100+ paying users.',
    },
    {
      year: 'Sep 2026 to Present',
      organization: 'Outsource Origin LLC',
      brand: 'outsource-origin',
      title:
        'Engineered Halcrus Ads, CreatorCut, Halcrus Agents, and AdsLive ($50K+ MRR) + Meta & Shopify approvals.',
      detail:
        'Leading product engineering across four live AI SaaS platforms serving over 5,500 paying users.',
    },
  ],
  principles: [
    {
      index: '01',
      statement: 'Ship to paying users, not slide decks.',
      detail: 'Real feedback starts the day someone puts a card down.',
    },
    {
      index: '02',
      statement: 'Own the whole path to production.',
      detail:
        'From schema and UI to VPS deployment and platform approvals, no handoff excuses.',
    },
    {
      index: '03',
      statement: 'Keep systems boringly reliable.',
      detail:
        'Simple, clean architecture always beats clever complexity at 3 a.m.',
    },
  ],
  quickFacts: [
    {
      label: 'Current Role',
      value: 'Lead Product Engineer, Outsource Origin LLC',
    },
    {
      label: 'Education',
      value: 'B.S. Computer Science, SZABIST (2022 to 2026)',
    },
    {
      label: 'Availability',
      value: 'Remote and US / Canada / UK Relocation',
    },
    {
      label: 'Track Record',
      value: '$52K+ Client MRR · 300+ 5-Star Orders',
    },
  ],
};
