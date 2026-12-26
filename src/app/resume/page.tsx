import Container from '@/components/common/Container';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { portfolioIdentity } from '@/config/PortfolioData';
import { resumeConfig } from '@/config/Resume';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = getMetadata('/resume');

export default function ResumePage() {
  return (
    <main className="py-12 sm:py-16">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          <span>Home</span>
        </Link>

        <header className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl leading-[1.1] font-medium tracking-[-0.03em] text-[#09090B] sm:text-4xl dark:text-[#FAFAFA]">
              Resume
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {portfolioIdentity.name} — {portfolioIdentity.roleTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={resumeConfig.url}
              download="Waqar_Ahmed_Resume.pdf"
              className="btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium"
            >
              <Download className="size-4" strokeWidth={2} />
              <span>Download PDF</span>
            </a>

            <a
              href={portfolioIdentity.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.11] px-4 text-sm font-medium text-zinc-700 transition-colors hover:border-black/25 hover:text-[#09090B] dark:border-white/[0.12] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-[#FAFAFA]"
            >
              <span>Book a call</span>
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </a>
          </div>
        </header>

        <section className="mt-10 overflow-hidden rounded-xl border border-black/[0.09] bg-[#FFFFFF] dark:border-white/[0.09] dark:bg-[#111113]">
          <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-3 text-xs dark:border-white/[0.08]">
            <span className="font-mono text-zinc-500 dark:text-zinc-400">
              Waqar_Ahmed_resume.pdf
            </span>
            <a
              href={resumeConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-300 dark:hover:text-[#FAFAFA]"
            >
              <span>Open raw</span>
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </a>
          </div>

          <iframe
            src={resumeConfig.url}
            title="Waqar Ahmed Resume PDF"
            className="h-[78vh] min-h-[680px] w-full bg-white"
          />

          <div className="flex flex-col items-start justify-between gap-2 border-t border-black/[0.08] px-4 py-3.5 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-zinc-400">
            <span>Embedded PDF blocked on your browser?</span>
            <a
              href={resumeConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#09090B] underline underline-offset-4 dark:text-[#FAFAFA]"
            >
              Open or download PDF directly
            </a>
          </div>
        </section>
      </Container>
    </main>
  );
}
