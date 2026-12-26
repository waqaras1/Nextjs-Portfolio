'use client';

import React, { useId } from 'react';

export default function HeroGeometry() {
  const uid = useId().replace(/:/g, '');

  const beamWashDarkId = `hero-beam-wash-dark-${uid}`;
  const beamWashLightId = `hero-beam-wash-light-${uid}`;
  const beamCoreDarkId = `hero-beam-core-dark-${uid}`;
  const beamCoreLightId = `hero-beam-core-light-${uid}`;
  const beamShimmerDarkId = `hero-beam-shimmer-dark-${uid}`;
  const beamShimmerLightId = `hero-beam-shimmer-light-${uid}`;
  const originGlowDarkId = `hero-origin-dark-${uid}`;
  const originGlowLightId = `hero-origin-light-${uid}`;
  const blurWideId = `hero-blur-wide-${uid}`;
  const blurMidId = `hero-blur-mid-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          {/* Soft Gaussian blur filters for volumetric studio beam falloff */}
          <filter
            id={blurWideId}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
          >
            <feGaussianBlur stdDeviation="46" />
          </filter>
          <filter
            id={blurMidId}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="11" />
          </filter>

          {/* Elevated top-right origin optical flare */}
          <radialGradient
            id={originGlowDarkId}
            cx="1382"
            cy="-20"
            r="390"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#CBD5E1" stopOpacity="0.085" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id={originGlowLightId}
            cx="1382"
            cy="-20"
            r="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Volumetric diagonal studio beam wash (Top-Right -> Bottom-Left) */}
          <linearGradient
            id={beamWashDarkId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.21" />
            <stop offset="30%" stopColor="#E2E8F0" stopOpacity="0.14" />
            <stop offset="68%" stopColor="#94A3B8" stopOpacity="0.068" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={beamWashLightId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* High-clarity specular core hairline */}
          <linearGradient
            id={beamCoreDarkId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="14%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#E2E8F0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={beamCoreLightId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#09090B" stopOpacity="0" />
            <stop offset="16%" stopColor="#09090B" stopOpacity="0.16" />
            <stop offset="56%" stopColor="#09090B" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </linearGradient>

          {/* Travelling specular light pulse */}
          <linearGradient
            id={beamShimmerDarkId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#F1F5F9" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={beamShimmerLightId}
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Light Mode — Sunlit Pure-White Architectural Sheen + Etched Graphite Hairline */}
        <g className="dark:hidden">
          <circle
            cx="1382"
            cy="-20"
            r="420"
            fill={`url(#${originGlowLightId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamWashLightId})`}
            strokeWidth="220"
            filter={`url(#${blurWideId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamWashLightId})`}
            strokeWidth="32"
            filter={`url(#${blurMidId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamCoreLightId})`}
            strokeWidth="1"
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamShimmerLightId})`}
            strokeWidth="2.2"
            className="hero-beam-shimmer"
          />
        </g>

        {/* Dark Mode — Volumetric Platinum Studio Beam */}
        <g className="hidden dark:block">
          <circle
            cx="1382"
            cy="-20"
            r="390"
            fill={`url(#${originGlowDarkId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamWashDarkId})`}
            strokeWidth="225"
            filter={`url(#${blurWideId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamWashDarkId})`}
            strokeWidth="30"
            filter={`url(#${blurMidId})`}
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamCoreDarkId})`}
            strokeWidth="1.25"
          />
          <line
            x1="1382"
            y1="-44"
            x2="115"
            y2="710"
            stroke={`url(#${beamShimmerDarkId})`}
            strokeWidth="1.75"
            className="hero-beam-shimmer"
          />
        </g>
      </svg>

      {/* Soft bottom dissolve into canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#F3F3F5] dark:to-[#09090B]" />
    </div>
  );
}
