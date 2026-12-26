'use client';

import Container from '@/components/common/Container';
import {
  BlurReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import {
  type CapabilityIconId,
  capabilityPillars,
  engagementTracks,
} from '@/config/PortfolioData';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'next-view-transitions';
import React from 'react';

function PillarIcon({ id }: { id: CapabilityIconId }) {
  switch (id) {
    case 'systems':
      return <Layers className="size-5" strokeWidth={1.9} />;
    case 'approvals':
      return <ShieldCheck className="size-5" strokeWidth={1.9} />;
    case 'infra':
      return <Server className="size-5" strokeWidth={1.9} />;
  }
}

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-slate-200/70 py-16 sm:py-20 dark:border-white/[0.07]"
    >
      <Container>
        <BlurReveal>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
            <Cpu className="size-3.5" strokeWidth={2.2} />
            <span>CAPABILITIES</span>
          </div>

          <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[#0A0D14] sm:text-4xl dark:text-[#F8FAFC]">
            Full-stack ownership without handoffs.
          </h2>

          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            One engineer across product architecture, AI pipelines, Tier-1
            platform compliance, and VPS production operations — built for teams
            that optimize for shipping speed and reliability.
          </p>
        </BlurReveal>

        {/* 3-Column Architectural Pillars */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {capabilityPillars.map((pillar) => (
            <StaggerItem key={pillar.id} className="h-full">
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-[#2563EB]/30 dark:border-white/[0.08] dark:bg-[#0D1526]/85 dark:shadow-none dark:hover:border-[#60A5FA]/30">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/25 to-transparent dark:via-[#60A5FA]/30"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/90 text-[#2563EB] dark:border-white/[0.08] dark:bg-[#131C2E] dark:text-[#60A5FA]">
                      <PillarIcon id={pillar.id} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums dark:text-slate-500">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#0A0D14] dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          strokeWidth={2.2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-white/[0.07]">
                  {pillar.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/[0.08] dark:bg-[#080c14]/75 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* 2-Column Engagement Strip */}
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {engagementTracks.map((track) => (
            <StaggerItem key={track.id} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7 dark:border-white/[0.08] dark:bg-[#0D1526]/85 dark:shadow-none">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
                    {track.eyebrow}
                  </span>
                  <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#0A0D14] dark:text-[#F8FAFC]">
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {track.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {track.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          strokeWidth={2.2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  {track.external ? (
                    <a
                      href={track.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        track.primary
                          ? 'btn-cobalt inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold tracking-tight sm:text-sm'
                          : 'inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 text-xs font-semibold text-[#0A0D14] transition-colors hover:border-slate-300 hover:bg-slate-50 sm:text-sm dark:border-white/[0.1] dark:bg-[#131C2E] dark:text-[#F8FAFC] dark:hover:border-white/[0.18]'
                      }
                    >
                      <span>{track.ctaLabel}</span>
                      <ArrowUpRight className="size-4" strokeWidth={2.2} />
                    </a>
                  ) : (
                    <Link
                      href={track.ctaHref}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 text-xs font-semibold text-[#0A0D14] transition-colors hover:border-slate-300 hover:bg-slate-50 sm:text-sm dark:border-white/[0.1] dark:bg-[#131C2E] dark:text-[#F8FAFC] dark:hover:border-white/[0.18]"
                    >
                      <span>{track.ctaLabel}</span>
                      <ArrowRight
                        className="size-4 text-slate-500 dark:text-slate-400"
                        strokeWidth={2.2}
                      />
                    </Link>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
