'use client';

import ProductBentoCard from '@/components/projects/ProductBentoCard';
import {
  allProducts,
  clientProducts,
  founderProducts,
} from '@/config/PortfolioData';
import { cn } from '@/lib/utils';
import React, { useState } from 'react';

type FilterTab = 'all' | 'client' | 'founder';

export default function ProjectsDirectory() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filters: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: allProducts.length },
    { id: 'client', label: 'Client Products', count: clientProducts.length },
    { id: 'founder', label: 'Founder Products', count: founderProducts.length },
  ];

  const visibleProducts =
    activeFilter === 'all'
      ? allProducts
      : activeFilter === 'client'
        ? clientProducts
        : founderProducts;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                isActive
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                  : 'border border-black/[0.09] text-zinc-600 hover:border-black/25 hover:text-[#09090B] dark:border-white/[0.1] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-[#FAFAFA]',
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums',
                  isActive
                    ? 'opacity-70'
                    : 'text-zinc-400 dark:text-zinc-500',
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {visibleProducts.map((product) => (
          <ProductBentoCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
