'use client';

import { FiverrLogo, HalcrusWordmark } from '@/components/common/BrandLogos';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

interface MarqueeItem {
  name: string;
  render: () => React.ReactNode;
}

const wordmarkClass =
  'text-[15px] sm:text-base font-medium tracking-tight text-zinc-800 dark:text-zinc-200';

const shippedItems: MarqueeItem[] = [
  {
    name: 'Outsource Origin LLC',
    render: () => (
      <span className="inline-flex items-center rounded-md bg-transparent px-0 py-0.5 dark:bg-white/95 dark:px-1.5 dark:py-1 dark:ring-1 dark:ring-white/[0.12]">
        <Image
          src="/company/outsource-origin.png"
          alt="Outsource Origin LLC"
          width={92}
          height={30}
          className="h-[22px] w-auto object-contain"
        />
      </span>
    ),
  },
  {
    name: 'Halcrus',
    render: () => <HalcrusWordmark className="h-[15px] w-auto" />,
  },
  {
    name: 'AdsLive',
    render: () => (
      <Image
        src="/brand/adslive.png"
        alt="AdsLive"
        width={60}
        height={30}
        className="h-[22px] w-auto object-contain invert dark:invert-0"
      />
    ),
  },
  {
    name: 'CreatorCut',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/brand/creatorcut-icon.png"
          alt=""
          width={24}
          height={24}
          className="size-6 object-contain"
        />
        <span className={wordmarkClass}>CreatorCut</span>
      </span>
    ),
  },
  {
    name: 'ClipsAstra',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/brand/clipsastra-icon.png"
          alt=""
          width={24}
          height={24}
          className="size-6 object-contain"
        />
        <span className={wordmarkClass}>ClipsAstra</span>
      </span>
    ),
  },
  {
    name: 'BotraAI',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/brand/botraai-icon.png"
          alt=""
          width={24}
          height={24}
          className="size-6 object-contain"
        />
        <span className={wordmarkClass}>BotraAI</span>
      </span>
    ),
  },
  {
    name: 'Wonkerbots',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/wonkerbots.webp"
          alt=""
          width={24}
          height={24}
          className="size-6 rounded-md object-contain"
        />
        <span className={wordmarkClass}>Wonkerbots</span>
      </span>
    ),
  },
  {
    name: 'ONEUPAI',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/company/oneupai.png"
          alt=""
          width={24}
          height={24}
          className="size-6 rounded-md object-contain"
        />
        <span className={wordmarkClass}>ONEUPAI</span>
      </span>
    ),
  },
  {
    name: 'AYKAYS',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <Image
          src="/company/aykays.png"
          alt=""
          width={24}
          height={24}
          className="size-6 rounded-md object-contain"
        />
        <span className={wordmarkClass}>AYKAYS</span>
      </span>
    ),
  },
  {
    name: 'Fiverr',
    render: () => (
      <span className="inline-flex items-center gap-2.5">
        <FiverrLogo className="size-6 shrink-0" />
        <span className={wordmarkClass}>Fiverr</span>
      </span>
    ),
  },
];

export default function ShippedForMarquee({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        'shipped-marquee-mask group/marquee relative w-full overflow-hidden py-1',
        className,
      )}
      aria-label="Companies and products shipped"
    >
      <div className="animate-shipped-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? 'true' : undefined}
            className={cn(
              'flex shrink-0 items-center gap-8 pr-8',
              dupIndex === 1 && 'select-none',
            )}
          >
            {shippedItems.map((item) => (
              <div
                key={`${dupIndex}-${item.name}`}
                className="shrink-0 opacity-85 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 dark:opacity-75 dark:hover:opacity-100"
              >
                {item.render()}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
