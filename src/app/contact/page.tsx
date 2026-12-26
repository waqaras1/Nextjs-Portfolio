import Container from '@/components/common/Container';
import ContactDirectPanel from '@/components/contact/ContactDirectPanel';
import ContactForm from '@/components/contact/ContactForm';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = getMetadata('/contact');

export default function ContactPage() {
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
            Let&apos;s build something that{' '}
            <span className="font-serif font-normal italic">ships.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Open to global remote roles, visa-sponsored onsite relocation (USA,
            Canada, UK), and select 0-to-1 SaaS builds requiring end-to-end
            delivery and Tier-1 API approvals.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactDirectPanel />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
