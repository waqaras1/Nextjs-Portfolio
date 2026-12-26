'use client';

import { portfolioIdentity } from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import { ArrowRight, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

interface ProfileHoverCardProps {
  children: React.ReactNode;
  className?: string;
}

interface CardCoords {
  top: number;
  left: number;
}

const VIEWPORT_PADDING = 12;
const VERTICAL_GAP = 12;
const CLOSE_DELAY_MS = 140;

export default function ProfileHoverCard({
  children,
  className,
}: ProfileHoverCardProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<CardCoords | null>(null);

  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardId = useId();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openCard = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  const closeImmediately = useCallback(() => {
    clearCloseTimer();
    setOpen(false);
  }, [clearCloseTimer]);

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const cardWidth = popoverRef.current?.offsetWidth ?? 310;
    const vw = window.innerWidth;

    const clampedLeft = Math.min(
      Math.max(VIEWPORT_PADDING, rect.left),
      Math.max(VIEWPORT_PADDING, vw - VIEWPORT_PADDING - cardWidth),
    );

    const top = rect.bottom + VERTICAL_GAP;
    setCoords({ top, left: clampedLeft });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const raf = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(raf);
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeImmediately();
      }
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, updatePosition, closeImmediately]);

  const handleBlurCapture = (e: React.FocusEvent) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (
      nextTarget &&
      (triggerRef.current?.contains(nextTarget) ||
        popoverRef.current?.contains(nextTarget))
    ) {
      return;
    }
    scheduleClose();
  };

  return (
    <>
      <div
        ref={triggerRef}
        className={cn('inline-flex items-center', className)}
        onMouseEnter={openCard}
        onMouseLeave={scheduleClose}
        onFocusCapture={openCard}
        onBlurCapture={handleBlurCapture}
        aria-describedby={open ? cardId : undefined}
      >
        {children}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={popoverRef}
                id={cardId}
                role="dialog"
                aria-label="Waqar Ahmed profile preview"
                onMouseEnter={openCard}
                onMouseLeave={scheduleClose}
                onFocusCapture={openCard}
                onBlurCapture={handleBlurCapture}
                style={{
                  position: 'fixed',
                  top: coords ? coords.top : -9999,
                  left: coords ? coords.left : -9999,
                }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.97 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -4, scale: 0.98 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.14 }
                    : { type: 'spring', stiffness: 460, damping: 32 }
                }
                className="fixed z-[999] w-[310px] rounded-2xl border border-black/[0.09] bg-white/95 p-4 text-left text-zinc-950 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.14)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#111114]/95 dark:text-zinc-100 dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)]"
              >
                {/* Invisible hover-intent bridge across the vertical gap */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-4 h-4 bg-transparent"
                />

                {/* Top 1px specular catchlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/35"
                />

                {/* Header Row: Studio Portrait + Name + Subtitle + Live Pulse Dot */}
                <div className="flex items-center gap-3">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/15">
                    <Image
                      src={portfolioIdentity.avatar}
                      alt={portfolioIdentity.name}
                      width={44}
                      height={44}
                      className="size-11 object-cover object-[50%_20%]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[14px] leading-tight font-medium tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                        {portfolioIdentity.name}
                      </p>
                      <span
                        title="Open to remote & US / CA / UK relocation"
                        className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400"
                      >
                        <span className="relative flex size-1.5">
                          {!prefersReducedMotion && (
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-zinc-900 opacity-35 dark:bg-zinc-100" />
                          )}
                          <span className="relative inline-flex size-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                        </span>
                        <span>Available</span>
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[12px] text-zinc-500 dark:text-zinc-400">
                      Lead Engineer, Outsource Origin · BSCS
                    </p>
                  </div>
                </div>

                {/* Concise 2-Line Bio */}
                <p className="mt-3 text-[12.5px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Lead Product Engineer at Outsource Origin LLC and former
                  founding engineer at ONEUPAI. Shipped $52K+ MRR across live AI
                  SaaS with Meta, Shopify, and Google approvals.
                </p>

                {/* Quiet Metadata Strip */}
                <div className="mt-3 flex items-center gap-1.5 border-t border-black/[0.07] pt-2.5 font-mono text-[11px] text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
                  <MapPin className="size-3 shrink-0 text-zinc-400 dark:text-zinc-500" />
                  <span>Remote · US / CA / UK Relocation</span>
                </div>

                {/* Footer CTA Link -> /about */}
                <Link
                  href="/about"
                  onClick={closeImmediately}
                  className="group/cta mt-3 flex w-full items-center justify-between rounded-full border border-black/[0.1] bg-black/[0.03] px-3.5 py-2 text-[12.5px] font-medium text-[#09090B] transition-all duration-200 hover:border-black/25 hover:bg-black/[0.06] dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-[#FAFAFA] dark:hover:border-white/25 dark:hover:bg-white/[0.1]"
                >
                  <span>Read my story &amp; journey</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
