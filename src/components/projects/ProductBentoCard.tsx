import { ApprovalLogo } from '@/components/common/BrandLogos';
import ProductPreviewStage from '@/components/projects/ProductPreviewStage';
import { type ShippedProduct } from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'next-view-transitions';
import React from 'react';

interface ProductBentoCardProps {
  product: ShippedProduct;
  compact?: boolean;
  className?: string;
}

export default function ProductBentoCard({
  product,
  compact = false,
  className,
}: ProductBentoCardProps) {
  return (
    <article className={cn('group flex h-full flex-col', className)}>
      <Link
        href={`/projects/${product.slug}`}
        className="block focus:outline-none"
        aria-label={`Read ${product.name} case study`}
      >
        <ProductPreviewStage
          product={product}
          size={compact ? 'compact' : 'default'}
        />
      </Link>

      <div className="mt-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href={`/projects/${product.slug}`}
              className="truncate text-[15px] font-medium tracking-[-0.015em] text-[#09090B] transition-opacity hover:opacity-75 dark:text-[#FAFAFA]"
            >
              {product.name}
            </Link>
            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${product.name} live site`}
              className="text-zinc-400 transition-colors hover:text-[#09090B] dark:text-zinc-500 dark:hover:text-[#FAFAFA]"
            >
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </a>
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              {product.category === 'client' ? 'Client' : 'Founder'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {product.approvalBrands?.map((brand) => (
              <ApprovalLogo key={brand} platform={brand} className="size-4" />
            ))}
            <span className="font-mono text-xs text-zinc-600 tabular-nums dark:text-zinc-300">
              {product.headlineMetric}
            </span>
          </div>
        </div>

        <p className="mt-1 text-[13px] leading-snug text-zinc-500 dark:text-zinc-400">
          {product.shortLine}
        </p>
      </div>
    </article>
  );
}
