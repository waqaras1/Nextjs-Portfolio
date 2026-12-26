'use client';

import {
  KineticCtaButton,
  SparkCopyButton,
} from '@/components/ui/TactileButton';
import { portfolioIdentity } from '@/config/PortfolioData';
import React from 'react';

export default function ContactDirectPanel() {
  const githubSocial = portfolioIdentity.socials.find((s) => s.id === 'github');
  const linkedinSocial = portfolioIdentity.socials.find(
    (s) => s.id === 'linkedin',
  );
  const xSocial = portfolioIdentity.socials.find((s) => s.id === 'x');

  return (
    <div className="space-y-8">
      <div className="border-t border-black/[0.09] pt-6 dark:border-white/[0.09]">
        <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
          Direct Booking
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Book a 15-minute scoping call to walk through founding role scope,
          0-to-1 architecture, or Meta / Shopify / Google approvals.
        </p>
        <div className="mt-4">
          <KineticCtaButton
            href={portfolioIdentity.calUrl}
            label="Schedule on Cal.com"
            external
          />
        </div>
      </div>

      <div className="border-t border-black/[0.09] pt-6 dark:border-white/[0.09]">
        <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
          Email &amp; Links
        </p>

        <div className="mt-3">
          <SparkCopyButton email={portfolioIdentity.email} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-zinc-500 dark:text-zinc-400">
          {githubSocial && (
            <a
              href={githubSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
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
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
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
              className="underline-offset-4 transition-colors hover:text-[#09090B] hover:underline dark:hover:text-[#FAFAFA]"
            >
              X
            </a>
          )}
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
        </div>

        <p className="mt-5 font-mono text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          Global Remote &amp; Visa-Sponsored Relocation (USA, Canada, UK) ·
          BSCS, SZABIST (2022–2026) · Replies within 24h
        </p>
      </div>
    </div>
  );
}
