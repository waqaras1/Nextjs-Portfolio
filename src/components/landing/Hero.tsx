'use client';

import {
  FiverrLogo,
  GoogleLogo,
  MetaLogo,
  ShopifyLogo,
} from '@/components/common/BrandLogos';
import Container from '@/components/common/Container';
import { BlurReveal } from '@/components/common/MotionPrimitives';
import HeroGeometry from '@/components/landing/HeroGeometry';
import ShippedForMarquee from '@/components/landing/ShippedForMarquee';
import CraftTooltip from '@/components/ui/CraftTooltip';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import {
  KineticCtaButton,
  SparkCopyButton,
} from '@/components/ui/TactileButton';
import { portfolioIdentity } from '@/config/PortfolioData';
import React from 'react';

const quietLinkClass =
  'relative py-0.5 transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100';

export default function Hero() {
  const githubSocial = portfolioIdentity.socials.find((s) => s.id === 'github');
  const linkedinSocial = portfolioIdentity.socials.find(
    (s) => s.id === 'linkedin',
  );
  const xSocial = portfolioIdentity.socials.find((s) => s.id === 'x');

  return (
    <section className="relative overflow-x-clip pt-10 pb-12 sm:pt-14 sm:pb-16">
      {/* Clean diagonal specular beam backdrop */}
      <HeroGeometry />

      <Container className="relative z-10">
        {/* Clean Identity Eyebrow (portrait now lives in the Navbar right above) */}
        <BlurReveal immediate delay={0} y={8} blur={0}>
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-zinc-600 dark:text-zinc-400">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              Founding Product Engineer · Remote &amp; US / CA / UK Relocation
            </span>
            <CraftTooltip
              title="Open to Remote & Relocation"
              description="Available for remote founding/senior roles, onsite relocation with visa sponsorship (USA, Canada, UK), and select 0-to-1 builds."
            >
              <span
                tabIndex={0}
                className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-zinc-950/[0.1] bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 shadow-xs focus:outline-none dark:border-white/[0.1] dark:bg-[#111113]/80 dark:text-zinc-300 dark:shadow-none"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100"
                />
                <span>Available</span>
              </span>
            </CraftTooltip>
          </div>
        </BlurReveal>

        {/* Signature Two-Line Display Headline with Cursor-Tracking Specular Sheen */}
        <BlurReveal immediate delay={0.04} y={10} blur={3}>
          <SpecularHeading
            as="h1"
            className="mt-6 max-w-4xl text-4xl leading-[1.04] font-medium tracking-[-0.035em] text-[#09090B] sm:text-5xl lg:text-[64px] dark:text-[#FAFAFA]"
          >
            Building 0-to-1 SaaS products{' '}
            <span className="lg:block">
              that{' '}
              <span className="font-serif font-normal tracking-[-0.015em] italic transition-all duration-500 group-hover/heading:drop-shadow-[0_0_24px_rgba(9,9,11,0.14)] dark:group-hover/heading:drop-shadow-[0_0_24px_rgba(255,255,255,0.28)]">
                scale to real revenue.
              </span>
            </span>
          </SpecularHeading>
        </BlurReveal>

        {/* Single Sharp Positioning Sentence */}
        <BlurReveal immediate delay={0.08} y={10} blur={2}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-400">
            {portfolioIdentity.heroSubheadline}
          </p>
        </BlurReveal>

        {/* Tactile Action Row */}
        <BlurReveal immediate delay={0.11} y={8} blur={0}>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <KineticCtaButton
              href={portfolioIdentity.calUrl}
              label="Book a 15-min call"
              external
            />

            <SparkCopyButton email={portfolioIdentity.email} />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-zinc-600 dark:text-zinc-400">
              {githubSocial && (
                <CraftTooltip
                  title="GitHub"
                  description="Code, repositories & activity (@waqaras1)"
                >
                  <a
                    href={githubSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={quietLinkClass}
                  >
                    GitHub
                  </a>
                </CraftTooltip>
              )}
              <span
                aria-hidden="true"
                className="text-zinc-300 dark:text-zinc-700"
              >
                ·
              </span>
              {linkedinSocial && (
                <CraftTooltip
                  title="LinkedIn"
                  description="Work history & founder endorsements (in/waqaras)"
                >
                  <a
                    href={linkedinSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={quietLinkClass}
                  >
                    LinkedIn
                  </a>
                </CraftTooltip>
              )}
              <span
                aria-hidden="true"
                className="text-zinc-300 dark:text-zinc-700"
              >
                ·
              </span>
              {xSocial && (
                <CraftTooltip
                  title="X"
                  description="Build logs & SaaS shipping notes (@waqar_ships)"
                >
                  <a
                    href={xSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={quietLinkClass}
                  >
                    X
                  </a>
                </CraftTooltip>
              )}
              <span
                aria-hidden="true"
                className="text-zinc-300 dark:text-zinc-700"
              >
                ·
              </span>
              <CraftTooltip
                title="Resume PDF"
                description="Open or download Waqar Ahmed's CV directly"
              >
                <a
                  href={portfolioIdentity.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={quietLinkClass}
                >
                  Resume
                </a>
              </CraftTooltip>
            </div>
          </div>
        </BlurReveal>

        {/* Bottom Split Rail: Proof Strip (6 cols) | Hairline | Company Marquee (6 cols) */}
        <BlurReveal immediate delay={0.14} y={8} blur={0}>
          <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-black/[0.08] pt-7 sm:mt-12 lg:grid-cols-12 dark:border-white/[0.09]">
            {/* Bottom-Left: 4-Item Proof Metrics & Individual Brand Tooltips */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 lg:col-span-6">
              <div>
                <p className="font-sans text-3xl leading-none font-medium tracking-[-0.03em] text-[#09090B] tabular-nums sm:text-[34px] dark:text-[#FAFAFA]">
                  $52K+
                </p>
                <p className="mt-2 text-[13px] leading-snug text-zinc-600 sm:whitespace-nowrap dark:text-zinc-400">
                  Client SaaS MRR
                </p>
              </div>

              <div>
                <p className="font-sans text-3xl leading-none font-medium tracking-[-0.03em] text-[#09090B] tabular-nums sm:text-[34px] dark:text-[#FAFAFA]">
                  5,600+
                </p>
                <p className="mt-2 text-[13px] leading-snug text-zinc-600 sm:whitespace-nowrap dark:text-zinc-400">
                  Active paying users
                </p>
              </div>

              {/* 300+ paired with Crisp Editorial Fiverr 'fi.' Mark & Portal Tooltip */}
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-sans text-3xl leading-none font-medium tracking-[-0.03em] text-[#09090B] tabular-nums sm:text-[34px] dark:text-[#FAFAFA]">
                    300+
                  </p>
                  <CraftTooltip
                    title="Fiverr Level 2 Seller"
                    description="300+ 5-star client deliveries with 100% completion rate."
                  >
                    <span
                      tabIndex={0}
                      className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                    >
                      <FiverrLogo className="size-5 shrink-0" />
                    </span>
                  </CraftTooltip>
                </div>
                <p className="mt-2 text-[13px] leading-snug text-zinc-600 sm:whitespace-nowrap dark:text-zinc-400">
                  5-star deliveries
                </p>
              </div>

              {/* Official Full-Color 24px Marks — Each with Individual Portal Tooltip */}
              <div>
                <div className="flex h-[34px] items-center gap-3">
                  <CraftTooltip
                    title="Meta App Review — 3 Apps Approved"
                    description="Halcrus Ads, Halcrus Agents & AdsLive · 16 restricted scopes including Marketing API & Ads Management."
                  >
                    <span
                      tabIndex={0}
                      className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                    >
                      <MetaLogo className="size-6 shrink-0" />
                    </span>
                  </CraftTooltip>

                  <CraftTooltip
                    title="Shopify App Approved"
                    description="Halcrus Agents · Production Storefront & Admin API integration for AI product updates & SEO."
                  >
                    <span
                      tabIndex={0}
                      className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                    >
                      <ShopifyLogo className="size-6 shrink-0" />
                    </span>
                  </CraftTooltip>

                  <CraftTooltip
                    title="Google OAuth Verified"
                    description="BotraAI · Restricted Calendar & Google Meet booking scopes cleared in production."
                  >
                    <span
                      tabIndex={0}
                      className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                    >
                      <GoogleLogo className="size-6 shrink-0" />
                    </span>
                  </CraftTooltip>
                </div>
                <p className="mt-2 text-[13px] leading-snug text-zinc-600 sm:whitespace-nowrap dark:text-zinc-400">
                  Platform approved
                </p>
              </div>
            </div>

            {/* Bottom-Right: Separated by Clean Vertical Hairline */}
            <div className="min-w-0 lg:col-span-6 lg:border-l lg:border-black/[0.08] lg:pl-8 lg:dark:border-white/[0.08]">
              <p className="mb-3.5 font-mono text-[11px] tracking-[0.14em] text-zinc-600 uppercase lg:text-right dark:text-zinc-400">
                COMPANIES &amp; PRODUCTS SHIPPED
              </p>
              <ShippedForMarquee />
            </div>
          </div>
        </BlurReveal>
      </Container>
    </section>
  );
}
