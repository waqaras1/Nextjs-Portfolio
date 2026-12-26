import Container from '@/components/common/Container';
import ExperienceSection from '@/components/landing/ExperienceSection';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = {
  ...getMetadata('/work-experience'),
  title: 'Experience & Track Record — Waqar Ahmed',
  description:
    'Founding Software Engineer, Independent SaaS Architect ($52K+ combined client MRR), and Level 2 Fiverr Engineer with 300+ 5-star deliveries.',
};

export default function WorkExperiencePage() {
  return (
    <main className="py-10 sm:py-14">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          <span>Home</span>
        </Link>
      </Container>

      <ExperienceSection standalone />
    </main>
  );
}
