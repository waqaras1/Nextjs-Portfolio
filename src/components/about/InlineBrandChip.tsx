'use client';

import {
  FiverrLogo,
  GoogleLogo,
  HalcrusMonogram,
  MetaLogo,
  ShopifyLogo,
} from '@/components/common/BrandLogos';
import CraftTooltip from '@/components/ui/CraftTooltip';
import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

export type InlineBrandKey =
  | 'szabist'
  | 'fiverr'
  | 'aykays'
  | 'oneupai'
  | 'outsource-origin'
  | 'wonkerbots'
  | 'halcrus-ads'
  | 'creatorcut'
  | 'halcrus-agents'
  | 'adslive'
  | 'meta'
  | 'shopify'
  | 'google'
  | 'botraai'
  | 'clipsastra';

interface BrandChipConfig {
  label: string;
  tooltipTitle: string;
  tooltipDescription: string;
  href?: string;
}

const brandChipConfigs: Record<InlineBrandKey, BrandChipConfig> = {
  szabist: {
    label: 'SZABIST',
    tooltipTitle: 'SZABIST University',
    tooltipDescription:
      'B.S. in Computer Science (2022 to 2026), Shaheed Zulfikar Ali Bhutto Institute of Science and Technology.',
  },
  fiverr: {
    label: 'Fiverr',
    tooltipTitle: 'Fiverr Level 2 Seller',
    tooltipDescription:
      '300+ five star client deliveries with a 100% completion rate from 2023 to 2025.',
  },
  aykays: {
    label: 'AYKAYS',
    tooltipTitle: 'AYKAYS Digital Agency',
    tooltipDescription:
      'Full Stack Developer shipping Next.js, TypeScript, and PostgreSQL client apps ahead of schedule.',
  },
  oneupai: {
    label: 'ONEUPAI',
    tooltipTitle: 'ONEUPAI SOLUTIONS, INC.',
    tooltipDescription:
      'Founding Software Engineer (Oct 2025 to Jul 2026). First engineer, built Wonkerbots.ai from blank repo.',
  },
  'outsource-origin': {
    label: 'Outsource Origin LLC',
    tooltipTitle: 'Outsource Origin LLC',
    tooltipDescription:
      'Lead Product Engineer (Sep 2026 to Present). Finished and scaled four live AI SaaS platforms past $50K+ MRR.',
  },
  wonkerbots: {
    label: 'Wonkerbots',
    tooltipTitle: 'Wonkerbots.ai ($2K+ MRR)',
    tooltipDescription:
      'Multi-agent AI chatbot and workflow platform built at ONEUPAI for 100+ paying users. Click for case study.',
    href: '/projects/wonkerbots',
  },
  'halcrus-ads': {
    label: 'Halcrus Ads',
    tooltipTitle: 'Halcrus Ads ($20K+ MRR)',
    tooltipDescription:
      'Autonomous Meta Ads specialist AI agent serving 2,000+ users, Meta App Review approved. Click for case study.',
    href: '/projects/halcrus-ads',
  },
  creatorcut: {
    label: 'CreatorCut',
    tooltipTitle: 'CreatorCut ($15K+ MRR)',
    tooltipDescription:
      'AI video clipping, viral scoring, browser editor, and 1-click social publishing for 2,000+ users. Click for case study.',
    href: '/projects/creatorcut',
  },
  'halcrus-agents': {
    label: 'Halcrus Agents',
    tooltipTitle: 'Halcrus Agents ($10K+ MRR)',
    tooltipDescription:
      'Multi-agent marketing and Shopify AI workspace for 1,000+ users, Meta and Shopify approved. Click for case study.',
    href: '/projects/halcrus-agents',
  },
  adslive: {
    label: 'AdsLive',
    tooltipTitle: 'AdsLive ($5K+ MRR)',
    tooltipDescription:
      'Conversational ChatGPT style Meta Ads manager serving 500+ paying users, Meta approved. Click for case study.',
    href: '/projects/adslive',
  },
  meta: {
    label: 'Meta',
    tooltipTitle: 'Meta App Review (3 Apps Approved)',
    tooltipDescription:
      'Cleared up to 16 restricted production permissions solo across Halcrus Ads, Halcrus Agents, and AdsLive.',
  },
  shopify: {
    label: 'Shopify',
    tooltipTitle: 'Shopify App Approved',
    tooltipDescription:
      'Production Storefront and Admin API approval on Halcrus Agents for store audits, image sync, and SEO.',
  },
  google: {
    label: 'Google',
    tooltipTitle: 'Google OAuth Verified',
    tooltipDescription:
      'Restricted Calendar and Google Meet production OAuth scopes verified on BotraAI.',
  },
  botraai: {
    label: 'BotraAI',
    tooltipTitle: 'BotraAI (Founder Product)',
    tooltipDescription:
      'Google Verified website AI booking and support agent with Multi-LLM routing and AES-256-GCM BYOK vault. Click for case study.',
    href: '/projects/botraai',
  },
  clipsastra: {
    label: 'ClipsAstra',
    tooltipTitle: 'ClipsAstra (Founder Product)',
    tooltipDescription:
      'AI long-form to short-form video repurposing SaaS built with Next.js, PostgreSQL, FFmpeg, and Cloudflare R2. Click for case study.',
    href: '/projects/clipsastra',
  },
};

export function BrandChipIcon({
  brand,
  size = 'sm',
}: {
  brand: InlineBrandKey;
  size?: 'sm' | 'md';
}) {
  const iconBox = size === 'md' ? 'size-5' : 'size-4';
  const svgSize = size === 'md' ? 'size-4' : 'size-3.5';

  switch (brand) {
    case 'meta':
      return <MetaLogo className={cn(svgSize, 'shrink-0')} />;
    case 'shopify':
      return <ShopifyLogo className={cn(svgSize, 'shrink-0')} />;
    case 'google':
      return <GoogleLogo className={cn(svgSize, 'shrink-0')} />;
    case 'fiverr':
      return <FiverrLogo className={cn(svgSize, 'shrink-0')} />;
    case 'szabist':
      return (
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white p-[1px] ring-1 ring-black/10',
            iconBox,
          )}
        >
          <Image
            src="/szabist.png"
            alt=""
            width={20}
            height={20}
            className="h-full w-full object-contain"
          />
        </span>
      );
    case 'outsource-origin':
      return (
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white p-[1.5px] ring-1 ring-black/10',
            iconBox,
          )}
        >
          <span className="relative block size-full overflow-hidden">
            <Image
              src="/company/outsource-origin.png"
              alt=""
              fill
              sizes="24px"
              className="object-cover object-left"
            />
          </span>
        </span>
      );
    case 'oneupai':
      return (
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white ring-1 ring-black/10 dark:bg-[#111113] dark:ring-white/10',
            iconBox,
          )}
        >
          <Image
            src="/company/oneupai.png"
            alt=""
            width={20}
            height={20}
            className="h-full w-full object-cover"
          />
        </span>
      );
    case 'aykays':
      return (
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white ring-1 ring-black/10 dark:bg-[#111113] dark:ring-white/10',
            iconBox,
          )}
        >
          <Image
            src="/company/aykays.png"
            alt=""
            width={20}
            height={20}
            className="h-full w-full object-cover"
          />
        </span>
      );
    case 'wonkerbots':
      return (
        <Image
          src="/wonkerbots.webp"
          alt=""
          width={20}
          height={20}
          className={cn('shrink-0 rounded-[4px] object-contain', iconBox)}
        />
      );
    case 'halcrus-ads':
    case 'halcrus-agents':
      return <HalcrusMonogram className={cn(svgSize, 'shrink-0')} />;
    case 'creatorcut':
      return (
        <Image
          src="/brand/creatorcut-icon.png"
          alt=""
          width={20}
          height={20}
          className={cn('shrink-0 object-contain', iconBox)}
        />
      );
    case 'adslive':
      return (
        <Image
          src="/brand/adslive-mark.png"
          alt=""
          width={20}
          height={20}
          className={cn(
            'shrink-0 object-contain invert dark:invert-0',
            iconBox,
          )}
        />
      );
    case 'botraai':
      return (
        <Image
          src="/brand/botraai-icon.png"
          alt=""
          width={20}
          height={20}
          className={cn('shrink-0 object-contain', iconBox)}
        />
      );
    case 'clipsastra':
      return (
        <Image
          src="/brand/clipsastra-icon.png"
          alt=""
          width={20}
          height={20}
          className={cn('shrink-0 object-contain', iconBox)}
        />
      );
  }
}

interface InlineBrandChipProps {
  brand: InlineBrandKey;
  label?: string;
}

const chipBaseClass =
  'mx-0.5 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-zinc-950/[0.1] bg-white px-2 py-0.5 align-baseline text-[14.5px] leading-snug font-medium text-zinc-900 shadow-[0_1px_2px_rgba(9,9,11,0.04)] transition-all duration-200 hover:border-zinc-950/25 hover:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-zinc-100 dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.1]';

export default function InlineBrandChip({
  brand,
  label,
}: InlineBrandChipProps) {
  const config = brandChipConfigs[brand];
  const displayLabel = label ?? config.label;

  return (
    <CraftTooltip
      title={config.tooltipTitle}
      description={config.tooltipDescription}
      className="align-baseline"
    >
      {config.href ? (
        <Link href={config.href} className={chipBaseClass}>
          <BrandChipIcon brand={brand} size="sm" />
          <span>{displayLabel}</span>
        </Link>
      ) : (
        <span tabIndex={0} className={chipBaseClass}>
          <BrandChipIcon brand={brand} size="sm" />
          <span>{displayLabel}</span>
        </span>
      )}
    </CraftTooltip>
  );
}
