'use client';

import { FiverrLogo } from '@/components/common/BrandLogos';
import Container from '@/components/common/Container';
import { BlurReveal } from '@/components/common/MotionPrimitives';
import {
  ExperienceCounterBeam,
  HorizonBeam,
} from '@/components/common/SectionAtmosphere';
import CraftTooltip from '@/components/ui/CraftTooltip';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import {
  education,
  experienceEntries,
  verifiedEndorsements,
} from '@/config/PortfolioData';
import Image from 'next/image';
import React from 'react';

interface ExperienceSectionProps {
  standalone?: boolean;
}

export default function ExperienceSection({
  standalone = false,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className={
        standalone
          ? 'relative overflow-x-clip py-8 sm:py-10'
          : 'relative scroll-mt-20 overflow-x-clip py-20 sm:py-24'
      }
    >
      {!standalone && <HorizonBeam />}
      <ExperienceCounterBeam />

      <Container className="relative z-10">
        {/* 12-Column Editorial Sticky Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Summary */}
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <BlurReveal immediate={standalone} blur={0}>
              <h2 className="font-mono text-xs tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
                Experience
              </h2>
              <SpecularHeading
                as="p"
                showUnderline
                className="mt-3 text-2xl leading-[1.15] font-medium tracking-[-0.03em] text-[#09090B] sm:text-[28px] dark:text-[#FAFAFA]"
              >
                End-to-end ownership.
              </SpecularHeading>
              <p className="mt-4 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                300+ 5-star Fiverr orders · Lead engineer on $52K+ MRR client
                SaaS
              </p>
            </BlurReveal>
          </div>

          {/* Right Compact Hairline Work Ledger + Education + Illuminated Vertical Spine */}
          <div className="relative lg:col-span-8 lg:border-l lg:border-black/[0.08] lg:pl-10 lg:dark:border-white/[0.08]">
            {/* Crisp luminous specular highlight along the top 140px of the vertical spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 -left-px hidden h-[140px] w-px bg-gradient-to-b from-black/25 via-black/10 to-transparent lg:block dark:from-white/35 dark:via-white/15"
            />

            <BlurReveal immediate={standalone} delay={0.04} blur={0}>
              <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
                {experienceEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-col justify-between gap-2.5 py-5 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <div className="flex items-start gap-3.5">
                      {entry.logo ? (
                        entry.logoVariant === 'mark-left' ? (
                          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.12]">
                            <div className="relative size-full overflow-hidden">
                              <Image
                                src={entry.logo}
                                alt={`${entry.company} logo`}
                                fill
                                sizes="36px"
                                className="object-cover object-left"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/[0.08] bg-white dark:border-white/[0.09] dark:bg-[#111113]">
                            <Image
                              src={entry.logo}
                              alt={`${entry.company} logo`}
                              width={36}
                              height={36}
                              className="size-9 object-cover"
                            />
                          </div>
                        )
                      ) : (
                        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.09] bg-zinc-100 font-mono text-xs font-medium text-[#09090B] dark:border-white/[0.1] dark:bg-[#111113] dark:text-[#FAFAFA]">
                          {entry.monogram ?? 'WA'}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3 className="text-[15px] font-medium tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]">
                            {entry.company}
                          </h3>
                          <span className="text-[13px] text-zinc-600 dark:text-zinc-400">
                            {entry.role}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] leading-snug text-zinc-600 dark:text-zinc-400">
                          {entry.outcomeLine}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 pl-[50px] font-mono text-xs text-zinc-600 tabular-nums sm:pl-0 sm:text-right dark:text-zinc-400">
                      {entry.shortPeriod}
                    </span>
                  </div>
                ))}
              </div>
            </BlurReveal>

            {/* Quiet 1-Row Education Entry (BSCS · SZABIST) */}
            <BlurReveal immediate={standalone} delay={0.06} blur={0}>
              <div className="mt-8 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
                  EDUCATION
                </p>

                <div className="flex flex-col justify-between gap-2.5 py-2 sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex items-center gap-3.5">
                    <CraftTooltip
                      title={education.institution}
                      description={education.fullName}
                    >
                      <span
                        tabIndex={0}
                        className="inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-black/10 focus:outline-none dark:ring-white/10"
                      >
                        <Image
                          src={education.logo}
                          alt={`${education.institution} logo`}
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      </span>
                    </CraftTooltip>

                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[15px] font-medium tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]">
                        {education.institution}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-zinc-300 dark:text-zinc-700"
                      >
                        ·
                      </span>
                      <span className="text-[13px] text-zinc-600 dark:text-zinc-400">
                        {education.degree}
                      </span>
                    </div>
                  </div>

                  <span className="shrink-0 pl-[46px] font-mono text-xs text-zinc-600 tabular-nums sm:pl-0 sm:text-right dark:text-zinc-400">
                    {education.period}
                  </span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>

        {/* Tapered Center-Lit Hairline Above Pull-Quotes */}
        <div
          aria-hidden="true"
          className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/20"
        />

        {/* Full-Width Borderless Editorial Pull-Quotes */}
        <BlurReveal immediate={standalone} delay={0.08} blur={0}>
          <div className="grid grid-cols-1 gap-8 pt-12 md:grid-cols-3 lg:gap-10">
            {verifiedEndorsements.map((item) => (
              <blockquote
                key={item.name}
                className="flex flex-col justify-between gap-4"
              >
                <p className="text-[14px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-2 text-xs">
                  {item.isFiverr && <FiverrLogo className="size-3.5 shrink-0" />}
                  <span className="font-medium text-[#09090B] dark:text-[#FAFAFA]">
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-zinc-300 dark:text-zinc-700"
                  >
                    ·
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {item.role}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </BlurReveal>
      </Container>
    </section>
  );
}
