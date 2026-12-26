import Container from '@/components/common/Container';
import ProjectsDirectory from '@/components/projects/ProjectsDirectory';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = {
  ...getMetadata('/projects'),
  title: 'Selected Work & Case Studies — Waqar Ahmed',
  description:
    'Seven production AI SaaS platforms engineered end-to-end — $52K+ combined client MRR across 5,600+ active paying users plus founder-built products.',
};

export default function ProjectsPage() {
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

        <header className="mt-6 max-w-2xl">
          <h1 className="text-3xl leading-[1.1] font-medium tracking-[-0.03em] text-[#09090B] sm:text-4xl dark:text-[#FAFAFA]">
            Shipped systems &amp;{' '}
            <span className="font-serif font-normal italic">case studies.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Commercial AI SaaS products engineered from blank repo to paid
            revenue and Meta, Shopify, and Google production approvals.
          </p>
        </header>

        <div className="mt-8">
          <ProjectsDirectory />
        </div>
      </Container>
    </main>
  );
}
