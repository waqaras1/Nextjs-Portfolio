'use client';

import { ThemeToggleButton } from '@/components/common/ThemeSwitch';
import CraftTooltip from '@/components/ui/CraftTooltip';
import ProfileHoverCard from '@/components/ui/ProfileHoverCard';
import { KineticCtaButton } from '@/components/ui/TactileButton';
import { portfolioIdentity } from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const dockNavItems = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const profileHref = pathname === '/' ? '/about' : '/';

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300 ease-out',
        scrolled ? 'px-4 pt-3' : 'px-0 pt-0',
      )}
    >
      <div
        className={cn(
          'relative mx-auto flex w-full items-center justify-between transition-all duration-300 ease-out',
          scrolled
            ? 'h-13 max-w-3xl rounded-full border border-zinc-950/[0.1] bg-white/90 px-3 shadow-[0_2px_6px_rgba(9,9,11,0.05),0_16px_40px_-14px_rgba(9,9,11,0.14)] backdrop-blur-xl sm:px-4 dark:border-white/[0.12] dark:bg-[#111114]/82 dark:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_24px_-8px_rgba(255,255,255,0.08)]'
            : 'h-16 max-w-6xl bg-transparent px-5 sm:px-8 lg:px-10',
        )}
      >
        {/* Top 1px specular catchlight on floating dock; bottom center-lit hairline at top */}
        {scrolled ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/35"
          />
        ) : (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent sm:inset-x-8 lg:inset-x-10 dark:via-white/[0.1]"
          />
        )}

        {/* Left: Crisp 28px Studio Portrait + Name + Pulsing Dot wrapped in Interactive ProfileHoverCard */}
        <ProfileHoverCard>
          <Link
            href={profileHref}
            className="group inline-flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-[#09090B] transition-opacity hover:opacity-90 dark:text-[#FAFAFA]"
          >
            <span className="relative inline-flex size-7 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/20">
              <Image
                src={portfolioIdentity.avatar}
                alt={portfolioIdentity.name}
                width={28}
                height={28}
                priority
                className="size-7 object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>

            <span>{portfolioIdentity.wordmark}</span>

            <span
              aria-hidden="true"
              className="relative ml-0.5 flex size-2 shrink-0"
            >
              {!prefersReducedMotion && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-zinc-900 opacity-35 dark:bg-zinc-100" />
              )}
              <span className="relative inline-flex size-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
            </span>
          </Link>
        </ProfileHoverCard>

        {/* Center: Ceramic white capsule in Light Mode; dark-glass capsule in Dark Mode */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className={cn(
            'hidden items-center gap-0.5 md:flex',
            !scrolled &&
              'rounded-full border border-zinc-950/[0.08] bg-white/90 px-1.5 py-1 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_6px_18px_-8px_rgba(9,9,11,0.09)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-none',
          )}
        >
          {dockNavItems.map((item) => {
            const isHovered = hoveredNav === item.label;
            const isActive =
              !item.href.startsWith('/#') && pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.label)}
                onFocus={() => setHoveredNav(item.label)}
                onBlur={() => setHoveredNav(null)}
                className={cn(
                  'relative rounded-full px-3 py-1 text-[13px] font-medium transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]',
                  isActive
                    ? 'text-[#09090B] dark:text-[#FAFAFA]'
                    : 'text-zinc-600 dark:text-zinc-400',
                )}
              >
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 rounded-full bg-zinc-950/[0.06] dark:bg-white/[0.09]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme switch with subtle glow ring + Kinetic CTA + Mobile toggle */}
        <div className="flex items-center gap-2.5">
          <CraftTooltip
            description="Toggle Light / Dark mode"
            side="bottom"
            align="end"
          >
            <ThemeToggleButton
              variant="circle"
              start="top-right"
              blur
              className="hover:border-black/20 hover:shadow-[0_0_16px_-2px_rgba(9,9,11,0.16)] dark:hover:border-white/25 dark:hover:shadow-[0_0_18px_-2px_rgba(255,255,255,0.22)]"
            />
          </CraftTooltip>

          <KineticCtaButton
            href={portfolioIdentity.calUrl}
            label="Book a call"
            external
            size="sm"
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-8 items-center justify-center rounded-full border border-black/[0.09] text-zinc-600 transition-colors hover:text-[#09090B] md:hidden dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className={cn(
            'mx-auto mt-2 border border-zinc-950/[0.08] bg-white/95 px-5 py-3 backdrop-blur-xl md:hidden dark:border-white/[0.1] dark:bg-[#111114]/95',
            scrolled ? 'max-w-3xl rounded-2xl shadow-lg' : 'w-full border-x-0',
          )}
        >
          <div className="flex flex-col gap-1">
            {dockNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-sm text-zinc-600 transition-colors hover:bg-black/[0.04] hover:text-[#09090B] dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-[#FAFAFA]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
