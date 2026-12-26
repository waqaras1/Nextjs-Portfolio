'use client';

import { portfolioIdentity } from '@/config/PortfolioData';
import Image from 'next/image';
import React, { useRef } from 'react';

export default function AboutPortraitPlate() {
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', `${e.clientX - rect.left}px`);
    el.style.setProperty('--py', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      className="group relative aspect-[4/5] w-full max-w-[340px] rounded-2xl border border-zinc-950/[0.08] bg-white p-2 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_14px_34px_-16px_rgba(9,9,11,0.1)] transition-all duration-500 hover:border-zinc-950/[0.16] hover:shadow-[0_2px_6px_rgba(9,9,11,0.06),0_22px_48px_-16px_rgba(9,9,11,0.16)] lg:max-w-none dark:border-white/[0.1] dark:bg-[#111114] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.65)] dark:hover:border-white/[0.22] dark:hover:shadow-[0_24px_70px_-20px_rgba(255,255,255,0.1)]"
    >
      {/* Cursor-tracking specular border spotlight (Light Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:hidden"
        style={{
          background:
            'radial-gradient(280px circle at var(--px, 50%) var(--py, 0%), rgba(9, 9, 11, 0.09), transparent 70%)',
        }}
      />

      {/* Cursor-tracking specular border spotlight (Dark Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:block"
        style={{
          background:
            'radial-gradient(280px circle at var(--px, 50%) var(--py, 0%), rgba(255, 255, 255, 0.2), transparent 70%)',
        }}
      />

      {/* Razor-thin top-edge platinum catchlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100 dark:via-white/45"
      />

      {/* Inner recessed studio portrait window */}
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#121316] ring-1 ring-black/[0.06] ring-inset dark:ring-white/[0.08]">
        <Image
          src={portfolioIdentity.avatar}
          alt={portfolioIdentity.name}
          fill
          priority
          sizes="(max-width: 1024px) 340px, 380px"
          className="scale-[1.03] object-cover object-top saturate-[0.86] transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:saturate-100 motion-reduce:transition-none motion-reduce:group-hover:scale-[1.03]"
        />

        {/* Subtle bottom vignette in Dark Mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent dark:block"
        />
      </div>
    </div>
  );
}
