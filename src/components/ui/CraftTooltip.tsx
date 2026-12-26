'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

interface CraftTooltipProps {
  children: React.ReactNode;
  title?: string;
  description: string;
  side?: 'top' | 'bottom';
  align?: 'center' | 'start' | 'end';
  className?: string;
}

interface Coords {
  top: number;
  left: number;
  caretLeft: number;
  resolvedSide: 'top' | 'bottom';
}

const VIEWPORT_PADDING = 12;
const GAP = 10;

export default function CraftTooltip({
  children,
  title,
  description,
  side = 'top',
  align = 'center',
  className,
}: CraftTooltipProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<Coords | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const tooltipId = useId();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const tooltipWidth = tooltipRef.current?.offsetWidth ?? 220;
    const tooltipHeight = tooltipRef.current?.offsetHeight ?? 58;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let resolvedSide = side;
    if (side === 'top' && rect.top - tooltipHeight - GAP < VIEWPORT_PADDING) {
      resolvedSide = 'bottom';
    } else if (
      side === 'bottom' &&
      rect.bottom + tooltipHeight + GAP > vh - VIEWPORT_PADDING
    ) {
      resolvedSide = 'top';
    }

    const triggerCenterX = rect.left + rect.width / 2;
    let idealLeft = triggerCenterX - tooltipWidth / 2;
    if (align === 'start') {
      idealLeft = rect.left;
    } else if (align === 'end') {
      idealLeft = rect.right - tooltipWidth;
    }

    const clampedLeft = Math.min(
      Math.max(VIEWPORT_PADDING, idealLeft),
      Math.max(VIEWPORT_PADDING, vw - VIEWPORT_PADDING - tooltipWidth),
    );

    const caretLeft = Math.min(
      Math.max(14, triggerCenterX - clampedLeft),
      tooltipWidth - 14,
    );

    const top =
      resolvedSide === 'top'
        ? rect.top - tooltipHeight - GAP
        : rect.bottom + GAP;

    setCoords({ top, left: clampedLeft, caretLeft, resolvedSide });
  }, [side, align]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const raf = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(raf);
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const handleClose = () => setOpen(false);
    window.addEventListener('scroll', handleClose, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', handleClose);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, updatePosition]);

  const activeSide = coords?.resolvedSide ?? side;
  const yOffset = activeSide === 'top' ? 6 : -6;

  return (
    <>
      <span
        ref={triggerRef}
        className={cn('inline-flex items-center', className)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocusCapture={() => setOpen(true)}
        onBlurCapture={() => setOpen(false)}
        aria-describedby={open ? tooltipId : undefined}
      >
        {children}
      </span>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={tooltipRef}
                id={tooltipId}
                role="tooltip"
                style={{
                  position: 'fixed',
                  top: coords ? coords.top : -9999,
                  left: coords ? coords.left : -9999,
                }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: yOffset, scale: 0.96 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: yOffset * 0.65, scale: 0.97 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.12 }
                    : { type: 'spring', stiffness: 500, damping: 32 }
                }
                className="pointer-events-none fixed z-[999] max-w-[240px] rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-left text-zinc-50 shadow-2xl dark:border-white/[0.12] dark:bg-[#141417] dark:text-zinc-100"
              >
                {/* Crisp 1px top specular border catchlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                {title && (
                  <span className="block text-[12px] leading-snug font-medium tracking-tight text-white">
                    {title}
                  </span>
                )}
                <span
                  className={cn(
                    'block text-[11.5px] leading-relaxed text-zinc-400',
                    title && 'mt-0.5',
                  )}
                >
                  {description}
                </span>

                {/* Subtle directional caret */}
                <span
                  aria-hidden="true"
                  style={{ left: coords ? coords.caretLeft : '50%' }}
                  className={cn(
                    'absolute size-2 -translate-x-1/2 rotate-45 border-zinc-800 bg-zinc-950 dark:border-white/[0.12] dark:bg-[#141417]',
                    activeSide === 'top'
                      ? '-bottom-1 border-r border-b'
                      : '-top-1 border-t border-l',
                  )}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
