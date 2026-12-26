'use client';

import Container from '@/components/common/Container';
import {
  BlurReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import {
  type ApprovalPlatformId,
  platformApprovals,
} from '@/config/PortfolioData';
import { BadgeCheck, ShieldCheck } from 'lucide-react';
import React from 'react';

function MetaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z" />
    </svg>
  );
}

function ShopifyMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Bag handle */}
      <path
        d="M8.75 7V5.6C8.75 3.85 10.15 2.5 11.9 2.5C13.65 2.5 15.05 3.85 15.05 5.6V7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Shopping bag silhouette */}
      <path
        d="M5.4 7H18.4L19.9 20.1C20 20.95 19.35 21.7 18.5 21.7H5.3C4.45 21.7 3.8 20.95 3.9 20.1L5.4 7Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Stylized S glyph */}
      <path
        d="M14.15 11.45C13.65 10.95 12.85 10.65 11.95 10.65C10.75 10.65 9.95 11.25 9.95 12.1C9.95 13.05 10.85 13.45 12.05 13.75C13.25 14.05 14.2 14.5 14.2 15.65C14.2 16.75 13.2 17.5 11.8 17.5C10.7 17.5 9.85 17.1 9.35 16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}

function PlatformBrandMark({ id }: { id: ApprovalPlatformId }) {
  switch (id) {
    case 'meta':
      return <MetaMark className="size-5" />;
    case 'shopify':
      return <ShopifyMark className="size-5" />;
    case 'google':
      return <GoogleMark className="size-[18px]" />;
  }
}

export default function PlatformApprovals() {
  return (
    <section
      id="approvals"
      className="scroll-mt-24 border-t border-slate-200/70 py-16 sm:py-20 dark:border-white/[0.07]"
    >
      <Container>
        <BlurReveal>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
            <ShieldCheck className="size-3.5" strokeWidth={2.2} />
            <span>PLATFORM APPROVALS &amp; COMPLIANCE</span>
          </div>

          <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[#0A0D14] sm:text-4xl dark:text-[#F8FAFC]">
            Cleared the audits most teams outsource.
          </h2>

          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Taking an AI SaaS live is half the job. Passing Meta App Review,
            Shopify Store approval, and Google restricted OAuth verification
            solo is what turns prototypes into real businesses.
          </p>
        </BlurReveal>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {platformApprovals.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_14px_34px_-16px_rgba(37,99,235,0.16)] dark:border-white/[0.08] dark:bg-[#0D1526]/85 dark:shadow-none dark:hover:border-[#60A5FA]/35 dark:hover:bg-[#131C2E]/90">
                {/* Subtle top edge sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/25 to-transparent dark:via-[#60A5FA]/30"
                />

                <div>
                  {/* Header: Official mark + Status badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/90 text-[#0A0D14] transition-colors group-hover:border-[#2563EB]/30 group-hover:text-[#2563EB] dark:border-white/[0.08] dark:bg-[#131C2E] dark:text-[#F8FAFC] dark:group-hover:border-[#60A5FA]/30 dark:group-hover:text-[#60A5FA]">
                      <PlatformBrandMark id={item.id} />
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#2563EB] dark:border-[#60A5FA]/25 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
                      <BadgeCheck className="size-3.5" strokeWidth={2.1} />
                      <span>{item.status}</span>
                    </span>
                  </div>

                  {/* Platform Title + Ships/Apps line */}
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#0A0D14] dark:text-[#F8FAFC]">
                    {item.platform}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    {item.appsLine}
                  </p>

                  {/* Concrete summary */}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.summary}
                  </p>
                </div>

                {/* Monospace Scope Chips */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-white/[0.07]">
                  {item.scopes.map((scope) => (
                    <span
                      key={scope}
                      className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/[0.08] dark:bg-[#080c14]/75 dark:text-slate-300"
                    >
                      {scope}
                    </span>
                  ))}
                  {item.extraScopesLabel && (
                    <span className="rounded-md border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2563EB] dark:border-[#60A5FA]/25 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
                      {item.extraScopesLabel}
                    </span>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
