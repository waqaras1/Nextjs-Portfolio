'use client';

import Container from '@/components/common/Container';
import { FooterEclipseArc } from '@/components/common/SectionAtmosphere';
import SpecularHeading from '@/components/ui/InteractiveHeading';
import {
  KineticCtaButton,
  SparkCopyButton,
} from '@/components/ui/TactileButton';
import { portfolioIdentity } from '@/config/PortfolioData';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import React from 'react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const githubSocial = portfolioIdentity.socials.find((s) => s.id === 'github');
  const linkedinSocial = portfolioIdentity.socials.find(
    (s) => s.id === 'linkedin',
  );
  const xSocial = portfolioIdentity.socials.find((s) => s.id === 'x');

  return (
    <footer className="relative overflow-x-clip">
      {/* Architectural convex horizon rim + soft rising dome glow */}
      <FooterEclipseArc />

      <Container className="relative z-10 pt-20 pb-12 sm:pt-24">
        {/* Quiet Editorial Closing Statement — Bookends Hero Serif Once */}
        <SpecularHeading
          as="h2"
          className="max-w-2xl text-2xl leading-snug font-medium tracking-[-0.025em] text-[#09090B] sm:text-[28px] dark:text-[#FAFAFA]"
        >
          Open to remote &amp; US / CA / UK roles or select{' '}
          <span className="font-serif font-normal tracking-[-0.01em] whitespace-nowrap italic transition-all duration-500 group-hover/heading:drop-shadow-[0_0_20px_rgba(9,9,11,0.12)] dark:group-hover/heading:drop-shadow-[0_0_20px_rgba(255,255,255,0.24)]">
            new builds.
          </span>
        </SpecularHeading>

        {/* Tactile Inline Action Row */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <KineticCtaButton
            href={portfolioIdentity.calUrl}
            label="Book a 15-min call"
            external
          />

          <SparkCopyButton email={portfolioIdentity.email} />

          <div className="flex items-center gap-3 text-[13px] text-zinc-600 dark:text-zinc-400">
            <Link
              href="/about"
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
            >
              About
            </Link>
            <span
              aria-hidden="true"
              className="text-zinc-300 dark:text-zinc-700"
            >
              ·
            </span>
            <a
              href={portfolioIdentity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
            >
              Resume PDF
            </a>
            <span
              aria-hidden="true"
              className="text-zinc-300 dark:text-zinc-700"
            >
              ·
            </span>
            <Link
              href="/contact"
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/[0.07] pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center dark:border-white/[0.07] dark:text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} {portfolioIdentity.name}
          </p>

          <div className="flex items-center gap-3">
            {githubSocial && (
              <a
                href={githubSocial.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
              >
                GitHub
              </a>
            )}
            <span
              aria-hidden="true"
              className="text-zinc-300 dark:text-zinc-700"
            >
              ·
            </span>
            {linkedinSocial && (
              <a
                href={linkedinSocial.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
              >
                LinkedIn
              </a>
            )}
            <span
              aria-hidden="true"
              className="text-zinc-300 dark:text-zinc-700"
            >
              ·
            </span>
            {xSocial && (
              <a
                href={xSocial.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
              >
                X
              </a>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
