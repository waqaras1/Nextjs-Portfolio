'use client';

import { cn } from '@/lib/utils';
import React, { useRef } from 'react';

interface SpecularHeadingProps {
  as?: 'h1' | 'h2' | 'p';
  children: React.ReactNode;
  className?: string;
  showUnderline?: boolean;
}

export default function SpecularHeading({
  as = 'h2',
  children,
  className,
  showUnderline = false,
}: SpecularHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--hx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--hy', `${e.clientY - rect.top}px`);
  };

  const Tag = as;

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      className="group/heading relative inline-block max-w-full"
    >
      <Tag className={cn('relative', className)}>
        {/* Base crisp text */}
        <span>{children}</span>

        {/* Cursor-tracking 180px specular platinum sheen (Dark Mode) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-clip-text text-transparent opacity-0 transition-opacity duration-300 select-none group-hover/heading:opacity-100 motion-reduce:hidden dark:inline"
          style={{
            backgroundImage:
              'radial-gradient(180px circle at var(--hx, 50%) var(--hy, 50%), rgba(255, 255, 255, 1) 0%, rgba(228, 228, 231, 0.72) 40%, transparent 78%)',
          }}
        >
          {children}
        </span>

        {/* Cursor-tracking 180px specular graphite/silver sheen (Light Mode) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inline bg-clip-text text-transparent opacity-0 transition-opacity duration-300 select-none group-hover/heading:opacity-100 motion-reduce:hidden dark:hidden"
          style={{
            backgroundImage:
              'radial-gradient(180px circle at var(--hx, 50%) var(--hy, 50%), rgba(113, 113, 122, 0.78) 0%, rgba(9, 9, 11, 0.28) 45%, transparent 78%)',
          }}
        >
          {children}
        </span>
      </Tag>

      {/* Razor-thin filament underline that ignites smoothly on hover */}
      {showUnderline && (
        <span
          aria-hidden="true"
          className="mt-2 block h-px w-0 bg-gradient-to-r from-zinc-900/65 via-zinc-900/20 to-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/heading:w-24 motion-reduce:transition-none dark:from-white/75 dark:via-white/25"
        />
      )}
    </div>
  );
}
