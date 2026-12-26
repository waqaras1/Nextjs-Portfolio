'use client';

import {
  ApprovalLogo,
  HalcrusMonogram,
  type BrandApprovalKey,
} from '@/components/common/BrandLogos';
import Container from '@/components/common/Container';
import {
  BlurReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import {
  HorizonBeam,
  WorkOrbitalArc,
} from '@/components/common/SectionAtmosphere';
import CraftTooltip from '@/components/ui/CraftTooltip';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import { galleryProducts, ledgerProducts } from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, { useRef } from 'react';

const approvalTooltipCopy: Record<
  BrandApprovalKey,
  { title: string; description: string }
> = {
  meta: {
    title: 'Meta App Review Approved',
    description:
      'Production Meta Marketing & Graph API scopes cleared solo.',
  },
  shopify: {
    title: 'Shopify App Approved',
    description:
      'Approved Storefront & Admin API integration for AI commerce workflows.',
  },
  google: {
    title: 'Google OAuth Verified',
    description:
      'Restricted Calendar & Google Meet booking scopes cleared in production.',
  },
};

function SpotlightFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      className={cn(
        'relative rounded-2xl border border-zinc-950/[0.08] bg-white p-2.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_14px_34px_-16px_rgba(9,9,11,0.1)] transition-all duration-300 group-hover:border-zinc-950/[0.16] group-hover:shadow-[0_2px_6px_rgba(9,9,11,0.06),0_22px_48px_-16px_rgba(9,9,11,0.16)] sm:p-3 dark:border-white/[0.08] dark:bg-[#111114] dark:shadow-none dark:group-hover:border-white/[0.2] dark:group-hover:shadow-[0_20px_60px_-20px_rgba(255,255,255,0.1)]',
        className,
      )}
    >
      {/* Cursor-tracking specular spotlight (Light Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:hidden"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgba(9, 9, 11, 0.075), transparent 70%)',
        }}
      />

      {/* Cursor-tracking specular spotlight (Dark Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:block"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgba(255, 255, 255, 0.14), transparent 70%)',
        }}
      />

      {/* Bright top-edge specular catchlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:via-white/55"
      />

      {children}
    </div>
  );
}

function getLedgerUserStat(ledgerMetric: string): string {
  const parts = ledgerMetric.split('·').map((s) => s.trim());
  return parts[1] ?? '';
}

function LedgerBrandEmblem({ slug }: { slug: string }) {
  return (
    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-950/[0.09] bg-white shadow-xs transition-colors duration-200 group-hover:border-zinc-950/[0.18] dark:border-white/[0.1] dark:bg-white/[0.04] dark:shadow-none dark:group-hover:border-white/[0.18]">
      {slug === 'halcrus-ads' ? (
        <HalcrusMonogram className="size-4" />
      ) : slug === 'creatorcut' ? (
        <Image
          src="/brand/creatorcut-icon.png"
          alt=""
          width={22}
          height={22}
          className="size-[22px] object-contain"
        />
      ) : slug === 'adslive' ? (
        <Image
          src="/brand/adslive-mark.png"
          alt=""
          width={22}
          height={22}
          className="size-[22px] object-contain invert dark:invert-0"
        />
      ) : null}
    </span>
  );
}

export default function ShippedSystems() {
  return (
    <section
      id="work"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24"
    >
      {/* Overhead gallery horizon spotlight + edge-masked orbital arc */}
      <HorizonBeam />
      <WorkOrbitalArc />

      <Container className="relative z-10">
        {/* Split Editorial Header — Pure Crisp Sans */}
        <BlurReveal blur={0}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
                01 / SELECTED WORK
              </p>
              <SpecularHeading
                as="h2"
                showUnderline
                className="mt-2.5 text-2xl leading-[1.15] font-medium tracking-[-0.03em] text-[#09090B] sm:text-3xl dark:text-[#FAFAFA]"
              >
                Selected production systems.
              </SpecularHeading>
            </div>

            <Link
              href="/projects"
              className="group/all inline-flex items-center gap-1.5 self-start text-xs font-medium text-zinc-600 transition-colors hover:text-[#09090B] sm:self-auto dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
            >
              <span>All 7 case studies</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>
        </BlurReveal>

        {/* Part A — Uniform 2-Column Architectural Matte Gallery */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {galleryProducts.map((product, index) => {
            const indexLabel = String(index + 1).padStart(2, '0');
            const isHalcrusAgents = product.slug === 'halcrus-agents';
            const isClipsAstra = product.slug === 'clipsastra';

            return (
              <StaggerItem key={product.slug}>
                <article className="group">
                  <Link
                    href={`/projects/${product.slug}`}
                    className="block focus:outline-none"
                    aria-label={`Read ${product.name} case study`}
                  >
                    <SpotlightFrame>
                      <div
                        className={cn(
                          'relative aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-zinc-950/[0.08] dark:ring-white/[0.08]',
                          isHalcrusAgents
                            ? 'bg-[#050914]'
                            : isClipsAstra
                              ? 'bg-zinc-200 dark:bg-zinc-900 dark:ring-white/15'
                              : 'bg-zinc-200 dark:bg-zinc-900',
                        )}
                      >
                        {product.image && (
                          <Image
                            src={product.image}
                            alt={`${product.name} showcase`}
                            fill
                            sizes="(max-width: 768px) 100vw, 540px"
                            className={cn(
                              'transition-all duration-500 ease-out group-hover:scale-[1.02]',
                              isHalcrusAgents
                                ? 'object-contain object-center p-2.5 sm:p-3'
                                : cn(
                                    'object-cover saturate-[0.9] group-hover:saturate-100',
                                    product.imagePosition === 'top'
                                      ? 'object-top'
                                      : 'object-center',
                                  ),
                              isClipsAstra &&
                                'dark:brightness-[0.88] dark:contrast-[1.04] dark:group-hover:brightness-[0.96]',
                            )}
                          />
                        )}
                        {isClipsAstra && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-xl dark:shadow-[inset_0_0_24px_rgba(0,0,0,0.28)]"
                          />
                        )}
                      </div>
                    </SpotlightFrame>
                  </Link>

                  {/* Uncluttered Editorial Footer Below Bezel */}
                  <div className="mt-4 px-1">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-zinc-500 tabular-nums dark:text-zinc-500">
                          {indexLabel}
                        </span>
                        <Link
                          href={`/projects/${product.slug}`}
                          className="truncate text-[16px] font-medium tracking-[-0.015em] text-[#09090B] transition-opacity hover:opacity-75 dark:text-[#FAFAFA]"
                        >
                          {product.name}
                        </Link>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-500">
                          {product.category === 'client' ? 'Client' : 'Founder'}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-sans text-[13px] font-medium text-[#09090B] tabular-nums dark:text-[#FAFAFA]">
                          {product.headlineMetric}
                        </span>

                        {product.approvalBrands?.map((brand) => (
                          <CraftTooltip
                            key={brand}
                            title={approvalTooltipCopy[brand].title}
                            description={approvalTooltipCopy[brand].description}
                            align="end"
                          >
                            <span
                              tabIndex={0}
                              className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                            >
                              <ApprovalLogo
                                platform={brand}
                                className="size-4 shrink-0"
                              />
                            </span>
                          </CraftTooltip>
                        ))}

                        <CraftTooltip description="Open live product" align="end">
                          <a
                            href={product.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${product.name} live site`}
                            className="inline-flex size-6 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-black/[0.05] hover:text-[#09090B] dark:text-zinc-500 dark:hover:bg-white/[0.08] dark:hover:text-[#FAFAFA]"
                          >
                            <ArrowUpRight className="size-3.5" strokeWidth={2} />
                          </a>
                        </CraftTooltip>
                      </div>
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-4">
                      <p className="text-sm leading-snug text-zinc-600 dark:text-zinc-400">
                        {product.shortLine}
                      </p>

                      <Link
                        href={`/projects/${product.slug}`}
                        className="hidden shrink-0 -translate-x-1 items-center gap-1 font-mono text-[11px] text-[#09090B] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex dark:text-[#FAFAFA]"
                      >
                        <span>Case study</span>
                        <ArrowRight className="size-3" strokeWidth={2} />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Part B — High-Impact Client Revenue Ledger (Locked Vertical Tabular Columns) */}
        <div className="mt-16">
          <div
            aria-hidden="true"
            className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/20"
          />

          <BlurReveal blur={0}>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <h3 className="font-mono text-xs tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
                HIGH-REVENUE CLIENT SYSTEMS
              </h3>
              <span className="font-mono text-[11px] tracking-[0.12em] text-zinc-600 uppercase tabular-nums dark:text-zinc-400">
                $40K+ COMBINED MRR · 4,500+ PAYING USERS
              </span>
            </div>
          </BlurReveal>

          <div className="mt-5 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {ledgerProducts.map((product, idx) => {
              const rowNum = String(idx + 5).padStart(2, '0');
              const userStat = getLedgerUserStat(product.ledgerMetric);
              const primaryBrand = product.approvalBrands?.[0];

              return (
                <div
                  key={product.slug}
                  className="group relative -mx-4 flex flex-col justify-between gap-4 rounded-xl px-4 py-6 transition-all duration-300 hover:bg-white hover:shadow-[0_1px_3px_rgba(9,9,11,0.04),0_10px_28px_-14px_rgba(9,9,11,0.09)] sm:flex-row sm:items-center sm:gap-6 dark:hover:bg-white/[0.035] dark:hover:shadow-none"
                >
                  {/* Trailing studio radial glow on row hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(420px_circle_at_24%_50%,rgba(9,9,11,0.038),transparent_72%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[radial-gradient(420px_circle_at_24%_50%,rgba(255,255,255,0.06),transparent_72%)]"
                  />

                  {/* Sweeping left-to-right 1px top specular beam on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 dark:from-white/55 dark:via-white/25"
                  />

                  {/* Left: Mono Index + Official Brand Emblem + Bold Title + Crisp 1-Line Summary */}
                  <Link
                    href={`/projects/${product.slug}`}
                    className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center sm:gap-4"
                  >
                    <span className="mt-2 shrink-0 font-mono text-xs text-zinc-500 tabular-nums sm:mt-0 dark:text-zinc-500">
                      {rowNum}
                    </span>
                    <LedgerBrandEmblem slug={product.slug} />
                    <div className="min-w-0">
                      <h4 className="text-lg font-medium tracking-[-0.02em] text-[#09090B] sm:text-xl dark:text-[#FAFAFA]">
                        {product.name}
                      </h4>
                      <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {product.shortLine}
                      </p>
                    </div>
                  </Link>

                  {/* Right: Strict Fixed-Column Tabular Grid (120px Revenue | 28px Approval Slot | 36px Arrow) */}
                  <div className="grid shrink-0 grid-cols-[1fr_28px_36px] items-center gap-3 pl-8 sm:grid-cols-[120px_28px_36px] sm:pl-0">
                    {/* Col 1: Strictly right-aligned Revenue + User Count */}
                    <Link
                      href={`/projects/${product.slug}`}
                      className="text-left sm:text-right"
                    >
                      <p className="font-sans text-lg leading-none font-medium tracking-[-0.02em] text-[#09090B] tabular-nums sm:text-xl dark:text-[#FAFAFA]">
                        {product.headlineMetric}
                      </p>
                      {userStat && (
                        <p className="mt-1 font-mono text-[11px] text-zinc-600 tabular-nums dark:text-zinc-400">
                          {userStat}
                        </p>
                      )}
                    </Link>

                    {/* Col 2: Fixed 28px Approval Mark Slot (keeps CreatorCut aligned vertically!) */}
                    <div className="flex w-[28px] items-center justify-center">
                      {primaryBrand && (
                        <CraftTooltip
                          title={approvalTooltipCopy[primaryBrand].title}
                          description={
                            approvalTooltipCopy[primaryBrand].description
                          }
                          align="end"
                        >
                          <span
                            tabIndex={0}
                            className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                          >
                            <ApprovalLogo
                              platform={primaryBrand}
                              className="size-5 shrink-0"
                            />
                          </span>
                        </CraftTooltip>
                      )}
                    </div>

                    {/* Col 3: Fixed 36px Kinetic Dual-Arrow Circle Button */}
                    <div className="flex justify-end">
                      <CraftTooltip description="Open live product" align="end">
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${product.name} live product`}
                          className="group/btn relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-black/[0.12] text-zinc-600 transition-colors duration-200 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white active:scale-95 dark:border-white/[0.14] dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
                        >
                          <span className="relative inline-block size-4 overflow-hidden">
                            <ArrowUpRight
                              className="absolute inset-0 size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-full group-hover/btn:-translate-y-full"
                              strokeWidth={2}
                            />
                            <ArrowUpRight
                              className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                              strokeWidth={2}
                            />
                          </span>
                        </a>
                      </CraftTooltip>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
