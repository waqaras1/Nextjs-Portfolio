import Container from '@/components/common/Container';
import { BlurReveal } from '@/components/common/MotionPrimitives';
import { HorizonBeam } from '@/components/common/SectionAtmosphere';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import { KineticCtaButton } from '@/components/ui/TactileButton';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { portfolioIdentity } from '@/config/PortfolioData';
import { resumeConfig } from '@/config/Resume';
import { ArrowLeft, ArrowUpRight, Download, FileText } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = getMetadata('/resume');

export default function ResumePage() {
  const viewerSrc = `${resumeConfig.url}#view=FitH`;

  return (
    <main className="relative overflow-x-clip">
      <HorizonBeam />

      <Container className="relative z-10 pt-10 pb-20 sm:pt-14 sm:pb-24">
        <BlurReveal immediate delay={0} y={8} blur={0}>
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={2}
            />
            <span>Back to Home</span>
          </Link>
        </BlurReveal>

        <BlurReveal immediate delay={0.04} y={10} blur={2}>
          <header className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-400">
                03 / RESUME
              </p>
              <SpecularHeading
                as="h1"
                showUnderline
                className="mt-2.5 text-3xl leading-[1.1] font-medium tracking-[-0.03em] text-[#09090B] sm:text-4xl dark:text-[#FAFAFA]"
              >
                Resume
              </SpecularHeading>
              <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                Founding Product Engineer &amp; AI Systems Architect · Remote
                &amp; US / CA / UK Relocation
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <KineticCtaButton
                href={resumeConfig.url}
                download={resumeConfig.filename}
                icon="download"
                label="Download PDF"
              />

              <a
                href={resumeConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-zinc-950/[0.12] bg-white px-4 text-sm font-medium text-zinc-800 shadow-[0_1px_2px_rgba(9,9,11,0.05)] transition-all duration-200 hover:border-zinc-950/30 hover:text-[#09090B] hover:shadow-[0_6px_20px_-6px_rgba(9,9,11,0.14)] dark:border-white/[0.12] dark:bg-[#111114] dark:text-zinc-200 dark:shadow-none dark:hover:border-white/25 dark:hover:text-[#FAFAFA]"
              >
                <span>Open in new tab</span>
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </a>

              <a
                href={portfolioIdentity.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 px-2 text-sm font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
              >
                <span>Book a 15-min call</span>
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
              </a>
            </div>
          </header>
        </BlurReveal>

        {/* Museum-Grade Ceramic / Obsidian PDF Viewer Bezel */}
        <BlurReveal immediate delay={0.08} y={10} blur={0}>
          <section className="relative mt-10 overflow-hidden rounded-2xl border border-zinc-950/[0.08] bg-white shadow-[0_1px_2px_rgba(9,9,11,0.04),0_14px_34px_-16px_rgba(9,9,11,0.1)] dark:border-white/[0.1] dark:bg-[#111114] dark:shadow-none">
            {/* Subtle top 1px specular catchlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/35"
            />

            {/* Viewer Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-950/[0.08] px-4 py-3 text-xs sm:px-5 dark:border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2">
                <FileText className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span className="font-mono font-medium text-[#09090B] dark:text-[#FAFAFA]">
                  {resumeConfig.filename}
                </span>
                <span
                  aria-hidden="true"
                  className="text-zinc-300 dark:text-zinc-700"
                >
                  ·
                </span>
                <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  2 pages · Updated 2026
                </span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={resumeConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-300 dark:hover:text-[#FAFAFA]"
                >
                  <span>Open in new tab</span>
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                </a>
                <a
                  href={resumeConfig.url}
                  download={resumeConfig.filename}
                  className="inline-flex items-center gap-1 font-mono text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-300 dark:hover:text-[#FAFAFA]"
                >
                  <Download className="size-3.5" strokeWidth={2} />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* Desktop / Tablet Multi-Page Embedded PDF Viewer */}
            <div className="hidden sm:block">
              <iframe
                src={viewerSrc}
                title="Waqar Ahmed Resume (2026)"
                className="h-[84vh] min-h-[780px] w-full bg-white"
              />
            </div>

            {/* Mobile Fallback Download Card */}
            <div className="flex flex-col items-start gap-4 px-5 py-8 sm:hidden">
              <div className="flex size-10 items-center justify-center rounded-xl border border-zinc-950/[0.09] bg-[#F3F3F5] dark:border-white/[0.1] dark:bg-[#18181B]">
                <FileText className="size-5 text-[#09090B] dark:text-[#FAFAFA]" />
              </div>
              <div>
                <p className="text-base font-medium text-[#09090B] dark:text-[#FAFAFA]">
                  {resumeConfig.filename}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  2 pages · Updated 2026. Open or download the full PDF for
                  crisp viewing on mobile browsers.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={resumeConfig.url}
                  download={resumeConfig.filename}
                  className="btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium"
                >
                  <Download className="size-4" strokeWidth={2} />
                  <span>Download PDF</span>
                </a>
                <a
                  href={resumeConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-zinc-950/[0.12] bg-white px-4 text-sm font-medium text-zinc-800 dark:border-white/[0.12] dark:bg-[#18181B] dark:text-zinc-200"
                >
                  <span>Open in new tab</span>
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </a>
              </div>
            </div>

            {/* Quiet Desktop Browser Fallback Footer */}
            <div className="hidden flex-col items-start justify-between gap-2 border-t border-zinc-950/[0.08] px-5 py-3.5 text-xs text-zinc-600 sm:flex sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-zinc-400">
              <span>Embedded PDF viewer blocked by your browser?</span>
              <div className="flex items-center gap-3">
                <a
                  href={resumeConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#09090B] underline underline-offset-4 dark:text-[#FAFAFA]"
                >
                  Open in new tab
                </a>
                <span
                  aria-hidden="true"
                  className="text-zinc-300 dark:text-zinc-700"
                >
                  ·
                </span>
                <a
                  href={resumeConfig.url}
                  download={resumeConfig.filename}
                  className="font-medium text-[#09090B] underline underline-offset-4 dark:text-[#FAFAFA]"
                >
                  Download PDF directly
                </a>
              </div>
            </div>
          </section>
        </BlurReveal>
      </Container>
    </main>
  );
}
