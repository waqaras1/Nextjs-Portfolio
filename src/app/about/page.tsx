import AboutPortraitPlate from '@/components/about/AboutPortraitPlate';
import InlineBrandChip, {
  BrandChipIcon,
} from '@/components/about/InlineBrandChip';
import {
  FiverrLogo,
  GoogleLogo,
  MetaLogo,
  ShopifyLogo,
} from '@/components/common/BrandLogos';
import Container from '@/components/common/Container';
import { BlurReveal } from '@/components/common/MotionPrimitives';
import { HorizonBeam } from '@/components/common/SectionAtmosphere';
import CraftTooltip from '@/components/ui/CraftTooltip';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import {
  KineticCtaButton,
  SparkCopyButton,
} from '@/components/ui/TactileButton';
import { generateMetadata as generatePageMetadata } from '@/config/Meta';
import { aboutData, portfolioIdentity } from '@/config/PortfolioData';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = generatePageMetadata('/about');

export default function AboutPage() {
  return (
    <main className="relative overflow-x-clip">
      {/* Overhead gallery horizon hairline + subtle top-right studio ambient sheen */}
      <HorizonBeam />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[580px] select-none dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 15%, rgba(255, 255, 255, 0.88), transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 hidden h-[420px] w-[580px] select-none dark:block"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 15%, rgba(255, 255, 255, 0.055), transparent 72%)',
        }}
      />

      <Container className="relative z-10 pt-10 pb-20 sm:pt-14 sm:pb-24">
        {/* Top Breadcrumb + Editorial Header */}
        <BlurReveal immediate delay={0} y={8} blur={0}>
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>
        </BlurReveal>

        <BlurReveal immediate delay={0.04} y={10} blur={3}>
          <div className="mt-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
              00 / ABOUT
            </p>
            <SpecularHeading
              as="h1"
              className="mt-3 max-w-3xl text-4xl leading-[1.06] font-medium tracking-[-0.035em] text-[#09090B] sm:text-5xl lg:text-[56px] dark:text-[#FAFAFA]"
            >
              {aboutData.headlinePrefix}{' '}
              <span className="font-serif font-normal tracking-[-0.015em] whitespace-nowrap italic transition-all duration-500 group-hover/heading:drop-shadow-[0_0_22px_rgba(9,9,11,0.12)] dark:group-hover/heading:drop-shadow-[0_0_22px_rgba(255,255,255,0.26)]">
                {aboutData.headlineItalic}
              </span>
            </SpecularHeading>
          </div>
        </BlurReveal>

        {/* 12-Column Asymmetric Magazine Split */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column: Museum-Grade Portrait + Hairline Quick Facts + CTAs */}
          <aside className="space-y-7 lg:sticky lg:top-28 lg:col-span-4">
            <BlurReveal immediate delay={0.08} y={10} blur={3}>
              <AboutPortraitPlate />
            </BlurReveal>

            {/* Borderless Hairline Quick Facts Ledger */}
            <BlurReveal immediate delay={0.12} y={8} blur={0}>
              <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
                {aboutData.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-0.5 py-3 text-[13px]"
                  >
                    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-zinc-500 uppercase dark:text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {fact.value}
                    </dd>
                  </div>
                ))}

                {/* Official Approval & Platform Marks */}
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.12em] text-zinc-500 uppercase dark:text-zinc-400">
                    Verified On
                  </dt>
                  <dd className="flex items-center gap-3">
                    <CraftTooltip
                      title="Meta App Review (3 Apps Approved)"
                      description="Halcrus Ads, Halcrus Agents, and AdsLive. Up to 16 restricted scopes cleared solo."
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                      >
                        <MetaLogo className="size-[18px]" />
                      </span>
                    </CraftTooltip>
                    <CraftTooltip
                      title="Shopify App Approved"
                      description="Halcrus Agents production Storefront and Admin API integration."
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                      >
                        <ShopifyLogo className="size-[18px]" />
                      </span>
                    </CraftTooltip>
                    <CraftTooltip
                      title="Google OAuth Verified"
                      description="BotraAI restricted Calendar and Google Meet booking scopes."
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                      >
                        <GoogleLogo className="size-[18px]" />
                      </span>
                    </CraftTooltip>
                    <CraftTooltip
                      title="Fiverr Level 2 Seller"
                      description="300+ five star client deliveries with a 100% completion rate."
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex cursor-default items-center transition-transform duration-200 hover:scale-110 focus:outline-none"
                      >
                        <FiverrLogo className="size-[18px]" />
                      </span>
                    </CraftTooltip>
                  </dd>
                </div>
              </dl>
            </BlurReveal>

            {/* Direct Actions */}
            <BlurReveal immediate delay={0.15} y={8} blur={0}>
              <div className="flex flex-wrap items-center gap-3">
                <KineticCtaButton
                  href={portfolioIdentity.calUrl}
                  label="Book a 15-min call"
                  external
                />
                <SparkCopyButton email={portfolioIdentity.email} />
              </div>
            </BlurReveal>
          </aside>

          {/* Right Editorial Column: Human Interactive Story, 5-Step Timeline, Principles */}
          <div className="space-y-14 lg:col-span-8 lg:border-l lg:border-black/[0.08] lg:pl-12 dark:lg:border-white/[0.08]">
            {/* The Story: 4 Tight Human Blocks with Inline Interactive Brand Chips */}
            <BlurReveal immediate delay={0.08} y={10} blur={0}>
              <section aria-labelledby="about-story-heading">
                <h2
                  id="about-story-heading"
                  className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400"
                >
                  The Story
                </h2>

                {/* Block 1: Intro */}
                <p className="mt-4 max-w-2xl text-[17.5px] leading-[1.78] font-medium tracking-[-0.012em] text-[#09090B] sm:text-[18.5px] dark:text-[#FAFAFA]">
                  Hey, I&apos;m Waqar. I build SaaS and AI products from a blank
                  repo all the way to paying users. I graduated with my BSCS
                  from <InlineBrandChip brand="szabist" /> while shipping real
                  software for teams around the world, and I care way more about
                  things working in production than looking good in a pitch
                  deck.
                </p>

                <div className="mt-8 max-w-2xl space-y-7 text-[16px] leading-[1.85] text-zinc-700 dark:text-zinc-300">
                  {/* Block 2: How I Got Here */}
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                      How I Got Here
                    </h3>
                    <p className="mt-2">
                      I learned fast by jumping straight into real client work
                      on <InlineBrandChip brand="fiverr" />, where I shipped
                      300+ five star orders fixing messy codebases and building
                      custom apps from scratch. From there I joined{' '}
                      <InlineBrandChip brand="oneupai" /> as their founding
                      engineer and built <InlineBrandChip brand="wonkerbots" />{' '}
                      end to end. In September 2026 I joined{' '}
                      <InlineBrandChip brand="outsource-origin" />, where I
                      finished and scaled four live AI platforms:{' '}
                      <InlineBrandChip brand="halcrus-ads" />,{' '}
                      <InlineBrandChip brand="creatorcut" />,{' '}
                      <InlineBrandChip brand="halcrus-agents" />, and{' '}
                      <InlineBrandChip brand="adslive" />. Together, those
                      products now sit past $50K+ in monthly revenue with over
                      5,500 paying users.
                    </p>
                  </div>

                  {/* Block 3: The Hard Stuff I Actually Enjoy */}
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                      The Hard Stuff I Actually Enjoy
                    </h3>
                    <p className="mt-2">
                      A lot of builds stall right after the demo. I like taking
                      ownership of the unglamorous parts that actually turn code
                      into a business: Linux VPS setups, billing, multi tenant
                      databases, and getting through strict platform reviews. I
                      have cleared <InlineBrandChip brand="meta" /> App Review
                      across three live apps (including 16 restricted
                      permissions like Marketing API and Ads Management), got{' '}
                      <InlineBrandChip brand="shopify" /> approval for store
                      auditing and AI product updates, and passed{' '}
                      <InlineBrandChip brand="google" /> OAuth verification for
                      live Calendar and Meet booking.
                    </p>
                  </div>

                  {/* Block 4: Outside Client Work & What's Next */}
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                      Outside Client Work &amp; What&apos;s Next
                    </h3>
                    <p className="mt-2">
                      On the side, I build and run my own products,{' '}
                      <InlineBrandChip brand="botraai" /> and{' '}
                      <InlineBrandChip brand="clipsastra" />. Right now I am
                      building at <InlineBrandChip brand="outsource-origin" />{' '}
                      while staying open to high ownership remote founding
                      roles, onsite relocation with visa sponsorship in the USA,
                      Canada, or the UK, and select 0 to 1 builds.
                    </p>
                  </div>
                </div>
              </section>
            </BlurReveal>

            {/* Subtle Center-Lit Hairline Divider */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/20"
            />

            {/* Interactive 5-Step Journey Timeline with Actual Brand Logos */}
            <BlurReveal delay={0.04} y={10} blur={0}>
              <section aria-labelledby="about-journey-heading">
                <h2
                  id="about-journey-heading"
                  className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400"
                >
                  Journey Timeline
                </h2>

                <ol className="relative mt-6 space-y-2 border-l border-black/[0.1] pl-5 dark:border-white/[0.1]">
                  {aboutData.journeyMilestones.map((milestone) => (
                    <li
                      key={`${milestone.year}-${milestone.organization}`}
                      className="group relative rounded-xl px-3.5 py-3.5 transition-all duration-200 hover:bg-white hover:shadow-[0_1px_3px_rgba(9,9,11,0.04),0_8px_22px_-12px_rgba(9,9,11,0.09)] dark:hover:bg-white/[0.03] dark:hover:shadow-none"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-[25px] size-2 rounded-full border border-black/30 bg-[#F3F3F5] transition-colors duration-200 group-hover:border-black group-hover:bg-black dark:border-white/40 dark:bg-[#09090B] dark:group-hover:border-white dark:group-hover:bg-white"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white/90 dark:border-white/[0.1] dark:bg-[#111114]">
                            <BrandChipIcon brand={milestone.brand} size="md" />
                          </span>
                          <span className="text-[14.5px] font-medium tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                            {milestone.organization}
                          </span>
                        </div>

                        <span className="font-mono text-[11.5px] tracking-wide text-zinc-500 tabular-nums dark:text-zinc-400">
                          {milestone.year}
                        </span>
                      </div>

                      <h3 className="mt-2 text-[14.5px] leading-snug font-medium text-zinc-800 dark:text-zinc-200">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {milestone.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </BlurReveal>

            {/* How I Work (3 Human Principles) */}
            <BlurReveal delay={0.06} y={10} blur={0}>
              <section aria-labelledby="about-principles-heading">
                <h2
                  id="about-principles-heading"
                  className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400"
                >
                  How I Work
                </h2>

                <div className="mt-5 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
                  {aboutData.principles.map((principle) => (
                    <div
                      key={principle.index}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[44px_1fr] sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
                        {principle.index}
                      </span>
                      <div>
                        <p className="text-[15.5px] font-medium tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                          {principle.statement}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </BlurReveal>

            {/* Direct Links Row */}
            <BlurReveal delay={0.08} y={8} blur={0}>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-[14px] font-medium">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 text-[#09090B] transition-opacity hover:opacity-75 dark:text-[#FAFAFA]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <span
                  aria-hidden="true"
                  className="text-zinc-300 dark:text-zinc-700"
                >
                  ·
                </span>

                <Link
                  href="/resume"
                  className="group inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
                >
                  <span>Download Resume PDF</span>
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </BlurReveal>
          </div>
        </div>
      </Container>
    </main>
  );
}
