'use client';

import React, { useId } from 'react';

/**
 * Full-width 1px center-ignited hairline paired with a soft downward gallery spotlight.
 */
export function HorizonBeam() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden select-none"
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-950/15 to-transparent dark:via-white/30" />
      <div className="mx-auto h-28 max-w-3xl bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(255,255,255,0.9)_0%,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(255,255,255,0.058)_0%,transparent_75%)]" />
    </div>
  );
}

/**
 * Expansive ultra-thin geometric orbital arc behind the upper-right of Selected Work,
 * vertically edge-masked so light never clips against a hard rectangular seam.
 */
export function WorkOrbitalArc() {
  const uid = useId().replace(/:/g, '');
  const darkGrad = `work-arc-dark-${uid}`;
  const lightGrad = `work-arc-light-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id={darkGrad}
            x1="160"
            y1="20"
            x2="1480"
            y2="140"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="30%" stopColor="#E2E8F0" stopOpacity="0.06" />
            <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="88%" stopColor="#CBD5E1" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={lightGrad}
            x1="160"
            y1="20"
            x2="1480"
            y2="140"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#09090B" stopOpacity="0" />
            <stop offset="30%" stopColor="#09090B" stopOpacity="0.045" />
            <stop offset="68%" stopColor="#09090B" stopOpacity="0.11" />
            <stop offset="88%" stopColor="#09090B" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Light Mode Arcs — Crisp Etched Hairlines */}
        <g className="dark:hidden">
          <path
            d="M 140 -36 Q 900 326 1520 68"
            stroke={`url(#${lightGrad})`}
            strokeWidth="1"
          />
          <path
            d="M 140 -22 Q 900 340 1520 82"
            stroke={`url(#${lightGrad})`}
            strokeWidth="1"
            opacity="0.45"
          />
        </g>

        {/* Dark Mode Arcs */}
        <g className="hidden dark:block">
          <path
            d="M 140 -36 Q 900 326 1520 68"
            stroke={`url(#${darkGrad})`}
            strokeWidth="1"
          />
          <path
            d="M 140 -22 Q 900 340 1520 82"
            stroke={`url(#${darkGrad})`}
            strokeWidth="1"
            opacity="0.5"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Soft counter-diagonal ambient ray (~45% of hero intensity) behind Experience,
 * masked smoothly at top and bottom so no hard horizontal cut line ever appears.
 */
export function ExperienceCounterBeam() {
  const uid = useId().replace(/:/g, '');
  const washDark = `exp-wash-dark-${uid}`;
  const washLight = `exp-wash-light-${uid}`;
  const coreDark = `exp-core-dark-${uid}`;
  const coreLight = `exp-core-light-${uid}`;
  const blurWide = `exp-blur-wide-${uid}`;
  const blurMid = `exp-blur-mid-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <filter
            id={blurWide}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
          >
            <feGaussianBlur stdDeviation="48" />
          </filter>
          <filter
            id={blurMid}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="12" />
          </filter>

          {/* Top-left (2%, -8%) -> Mid-right (78%, 92%), softened to ~45% intensity */}
          <linearGradient
            id={washDark}
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.072" />
            <stop offset="38%" stopColor="#CBD5E1" stopOpacity="0.045" />
            <stop offset="72%" stopColor="#94A3B8" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={washLight}
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="74%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={coreDark}
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="22%" stopColor="#F8FAFC" stopOpacity="0.24" />
            <stop offset="58%" stopColor="#E2E8F0" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={coreLight}
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#09090B" stopOpacity="0" />
            <stop offset="22%" stopColor="#09090B" stopOpacity="0.09" />
            <stop offset="58%" stopColor="#09090B" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Light Mode Counter-Beam */}
        <g className="dark:hidden">
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${washLight})`}
            strokeWidth="170"
            filter={`url(#${blurWide})`}
          />
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${washLight})`}
            strokeWidth="18"
            filter={`url(#${blurMid})`}
          />
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${coreLight})`}
            strokeWidth="1"
          />
        </g>

        {/* Dark Mode Counter-Beam */}
        <g className="hidden dark:block">
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${washDark})`}
            strokeWidth="180"
            filter={`url(#${blurWide})`}
          />
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${washDark})`}
            strokeWidth="20"
            filter={`url(#${blurMid})`}
          />
          <line
            x1="29"
            y1="-61"
            x2="1123"
            y2="699"
            stroke={`url(#${coreDark})`}
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Architectural convex horizon curve with a center-lit platinum rim and rising dome glow for Footer.
 */
export function FooterEclipseArc() {
  const uid = useId().replace(/:/g, '');
  const rimDark = `footer-rim-dark-${uid}`;
  const rimLight = `footer-rim-light-${uid}`;
  const domeDark = `footer-dome-dark-${uid}`;
  const domeLight = `footer-dome-light-${uid}`;
  const haloBlur = `footer-halo-blur-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[240px] overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <filter
            id={haloBlur}
            x="-10%"
            y="-40%"
            width="120%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <linearGradient
            id={rimDark}
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="22%" stopColor="#E2E8F0" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.44" />
            <stop offset="78%" stopColor="#E2E8F0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={rimLight}
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#09090B" stopOpacity="0" />
            <stop offset="22%" stopColor="#09090B" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#09090B" stopOpacity="0.14" />
            <stop offset="78%" stopColor="#09090B" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>

          <radialGradient
            id={domeDark}
            cx="720"
            cy="26"
            r="590"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.115" />
            <stop offset="44%" stopColor="#E2E8F0" stopOpacity="0.042" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={domeLight}
            cx="720"
            cy="26"
            r="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Light Mode Eclipse Arc — Pure-White Ceramic Dome + Etched 1px Rim */}
        <g className="dark:hidden">
          <path
            d="M -40 72 Q 720 -16 1480 72 L 1480 240 L -40 240 Z"
            fill={`url(#${domeLight})`}
          />
          <path
            d="M -40 72 Q 720 -16 1480 72"
            stroke={`url(#${rimLight})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Dark Mode Eclipse Arc */}
        <g className="hidden dark:block">
          <path
            d="M -40 72 Q 720 -16 1480 72 L 1480 240 L -40 240 Z"
            fill={`url(#${domeDark})`}
          />
          <path
            d="M -40 72 Q 720 -16 1480 72"
            stroke={`url(#${rimDark})`}
            strokeWidth="6"
            opacity="0.45"
            filter={`url(#${haloBlur})`}
          />
          <path
            d="M -40 72 Q 720 -16 1480 72"
            stroke={`url(#${rimDark})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
}
