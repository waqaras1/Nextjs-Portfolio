'use client';

import { cn } from '@/lib/utils';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'next-view-transitions';
import React, { useState } from 'react';

interface KineticCtaButtonProps {
  href: string;
  label: string;
  external?: boolean;
  download?: string;
  icon?: 'arrow' | 'download';
  size?: 'sm' | 'md';
  className?: string;
}

export function KineticCtaButton({
  href,
  label,
  external = true,
  download,
  icon = 'arrow',
  size = 'md',
  className,
}: KineticCtaButtonProps) {
  const innerSizeClass =
    size === 'sm' ? 'h-8 px-3.5 text-xs gap-1.5' : 'h-10 px-5 text-sm gap-2';

  const outerClass = cn(
    'group relative inline-flex overflow-hidden rounded-full p-[1.5px] transition-all duration-300 active:scale-[0.96]',
    'bg-zinc-950 hover:shadow-[0_0_28px_-2px_rgba(9,9,11,0.32)]',
    'dark:bg-white dark:hover:bg-white/20 dark:hover:shadow-[0_0_32px_-2px_rgba(255,255,255,0.42),0_0_12px_rgba(255,255,255,0.22)]',
    className,
  );

  const content = (
    <>
      {/* Orbiting specular energy ring around perimeter on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-120%] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
      >
        <span
          className="block size-full animate-[spin_2.2s_linear_infinite]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 210deg, rgba(255,255,255,0.95) 285deg, rgba(212,212,216,0.4) 330deg, transparent 360deg)',
          }}
        />
      </span>

      {/* Inner pill that fractures & inverts cleanly into glowing obsidian on hover */}
      <span
        className={cn(
          'relative z-10 inline-flex w-full items-center justify-center overflow-hidden rounded-full font-medium transition-colors duration-300',
          'bg-zinc-950 text-white group-hover:bg-zinc-900',
          'dark:bg-white dark:text-zinc-950 dark:group-hover:bg-zinc-950 dark:group-hover:text-white',
          innerSizeClass,
        )}
      >
        {/* Opposing diagonal "Contrast Crack" energy blades shearing outward from center */}
        <span
          aria-hidden="true"
          className="crack-blade-left pointer-events-none absolute inset-y-[-20%] left-1/2 -ml-3 w-6 opacity-0 bg-gradient-to-r from-transparent via-white/95 to-transparent"
        />
        <span
          aria-hidden="true"
          className="crack-blade-right pointer-events-none absolute inset-y-[-20%] left-1/2 -ml-3 w-6 opacity-0 bg-gradient-to-r from-transparent via-white/95 to-transparent"
        />

        {/* Subtle top rim specular glint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Rolling vertical dual-slot label */}
        <span className="relative z-10 inline-flex h-[1.25em] flex-col overflow-hidden leading-[1.25em]">
          <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:hidden"
          >
            {label}
          </span>
        </span>

        {/* Dual-icon kinetic launch */}
        <span
          aria-hidden="true"
          className="relative z-10 inline-block size-3.5 overflow-hidden"
        >
          {icon === 'download' ? (
            <>
              <Download
                className="absolute inset-0 size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-full motion-reduce:group-hover:translate-y-0"
                strokeWidth={2.1}
              />
              <Download
                className="absolute inset-0 size-3.5 -translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:hidden"
                strokeWidth={2.1}
              />
            </>
          ) : (
            <>
              <ArrowUpRight
                className="absolute inset-0 size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                strokeWidth={2.1}
              />
              <ArrowUpRight
                className="absolute inset-0 size-3.5 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
                strokeWidth={2.1}
              />
            </>
          )}
        </span>
      </span>
    </>
  );

  if (download) {
    return (
      <a href={href} download={download} className={outerClass}>
        {content}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={outerClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={outerClass}>
      {content}
    </Link>
  );
}

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface SparkCopyButtonProps {
  email: string;
  className?: string;
}

export function SparkCopyButton({ email, className }: SparkCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setBurstKey((prev) => prev + 1);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={cn(
          'group relative inline-flex h-10 cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-zinc-950/[0.12] bg-white px-4 font-mono text-xs text-zinc-800 shadow-[0_1px_2px_rgba(9,9,11,0.05)] backdrop-blur-xs transition-all duration-200 hover:border-zinc-950/30 hover:bg-white hover:text-[#09090B] hover:shadow-[0_6px_20px_-6px_rgba(9,9,11,0.14)] active:scale-[0.96] dark:border-white/[0.13] dark:bg-[#09090B]/70 dark:text-zinc-300 dark:shadow-none dark:hover:border-white/35 dark:hover:bg-[#09090B]/70 dark:hover:text-[#FAFAFA] dark:hover:shadow-[0_0_24px_-4px_rgba(255,255,255,0.18)]',
          className,
        )}
      >
        {/* Fast diagonal specular sheen sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full -skew-x-[24deg] bg-gradient-to-r from-transparent via-black/[0.11] to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[300%] motion-reduce:hidden dark:via-white/[0.18]"
        />

        <span className="relative z-10 inline-flex items-center gap-2">
          {copied ? (
            <>
              <Check className="size-3.5" strokeWidth={2.2} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy
                className="size-3.5 text-zinc-500 dark:text-zinc-400"
                strokeWidth={1.9}
              />
              <span>{email}</span>
            </>
          )}
        </span>
      </button>

      {/* Monochrome radial shockwave ring + 8-tick micro-spark burst on click */}
      <AnimatePresence>
        {!prefersReducedMotion && burstKey > 0 && copied && (
          <span
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Radial shockwave ring */}
            <motion.span
              initial={{ scale: 0.6, opacity: 0.55 }}
              animate={{ scale: 1.85, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-1/2 left-1/2 block size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-900/50 dark:border-white/60"
            />

            {/* 8 radial ticks */}
            {SPARK_ANGLES.map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const dist = i % 2 === 0 ? 28 : 21;
              const tx = Math.cos(rad) * dist;
              const ty = Math.sin(rad) * dist;
              return (
                <motion.span
                  key={angle}
                  initial={{ x: 0, y: 0, opacity: 1, scaleY: 0.55 }}
                  animate={{ x: tx, y: ty, opacity: 0, scaleY: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ rotate: `${angle + 90}deg` }}
                  className="absolute top-0 left-0 block h-[7px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900 dark:bg-white"
                />
              );
            })}
          </span>
        )}
      </AnimatePresence>
    </span>
  );
}
