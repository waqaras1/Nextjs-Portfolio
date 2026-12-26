import { ApprovalLogo } from '@/components/common/BrandLogos';
import { type ShippedProduct } from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

interface ProductPreviewStageProps {
  product: ShippedProduct;
  size?: 'compact' | 'default' | 'large';
  className?: string;
}

export default function ProductPreviewStage({
  product,
  size = 'default',
  className,
}: ProductPreviewStageProps) {
  const aspectClass = size === 'large' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  if (product.image) {
    const isHalcrusAgents = product.slug === 'halcrus-agents';
    const isClipsAstra = product.slug === 'clipsastra';
    const objectPositionClass =
      product.imagePosition === 'top' ? 'object-top' : 'object-center';

    return (
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-xl border border-black/10 dark:border-white/10',
          isHalcrusAgents
            ? 'bg-[#050914]'
            : 'bg-zinc-100 dark:bg-zinc-900',
          aspectClass,
          className,
        )}
      >
        <Image
          src={product.image}
          alt={`${product.name} showcase`}
          fill
          sizes={
            size === 'large'
              ? '(max-width: 1024px) 100vw, 860px'
              : size === 'compact'
                ? '(max-width: 768px) 100vw, 320px'
                : '(max-width: 768px) 100vw, 440px'
          }
          className={cn(
            'transition-all duration-500 ease-out group-hover:scale-[1.015]',
            isHalcrusAgents
              ? 'object-contain object-center p-2.5 sm:p-4'
              : cn('object-cover', objectPositionClass),
            isClipsAstra &&
              'dark:brightness-[0.88] dark:contrast-[1.04] dark:group-hover:brightness-[0.96]',
          )}
        />
      </div>
    );
  }

  const visibleStats =
    size === 'compact'
      ? product.previewStats.slice(0, 2)
      : product.previewStats;

  return (
    <div
      className={cn(
        'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-black/[0.09] bg-[#FFFFFF] dark:border-white/[0.09] dark:bg-[#111113]',
        aspectClass,
        size === 'large'
          ? 'p-6 sm:p-8'
          : size === 'compact'
            ? 'p-3.5'
            : 'p-4 sm:p-5',
        className,
      )}
    >
      {/* Top Monochrome Browser Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-black/[0.08] pb-2.5 dark:border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <span className="size-2 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <span className="size-2 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>
        <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {product.domain}
        </span>
      </div>

      {/* Center Typographic Telemetry */}
      <div className="my-auto py-3">
        <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-400 uppercase dark:text-zinc-500">
          {product.previewSystemLabel}
        </p>

        <div
          className={cn(
            'mt-3 grid gap-4 border-t border-black/[0.08] pt-3 dark:border-white/[0.08]',
            visibleStats.length === 2 ? 'grid-cols-2' : 'grid-cols-3',
          )}
        >
          {visibleStats.map((stat) => (
            <div key={stat.label}>
              <p
                className={cn(
                  'truncate font-mono font-medium tracking-[-0.02em] text-[#09090B] tabular-nums dark:text-[#FAFAFA]',
                  size === 'large'
                    ? 'text-xl sm:text-2xl'
                    : size === 'compact'
                      ? 'text-xs sm:text-sm'
                      : 'text-sm sm:text-base',
                )}
              >
                {stat.value}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Approval Strip */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {product.approvalBrands?.map((brand) => (
            <ApprovalLogo key={brand} platform={brand} className="size-4" />
          ))}
          {product.approvals && product.approvals.length > 0 && (
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {product.approvals.join(' · ')}
            </span>
          )}
        </div>
        <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
          {product.category === 'client' ? 'Client SaaS' : 'Founder SaaS'}
        </span>
      </div>
    </div>
  );
}
