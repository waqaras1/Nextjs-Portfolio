import { ApprovalLogo } from '@/components/common/BrandLogos';
import Container from '@/components/common/Container';
import ProductPreviewStage from '@/components/projects/ProductPreviewStage';
import { siteConfig } from '@/config/Meta';
import {
  allProducts,
  getAdjacentProducts,
  getProductBySlug,
} from '@/config/PortfolioData';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import { notFound } from 'next/navigation';
import React from 'react';

interface ProjectCaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: 'Case Study Not Found — Waqar Ahmed' };
  }

  const ogImage = product.image ?? siteConfig.ogImage;

  return {
    metadataBase: new URL(siteConfig.url),
    title: `${product.name} — Case Study | Waqar Ahmed`,
    description: product.caseStudy.summary,
    openGraph: {
      title: `${product.name} — Case Study | Waqar Ahmed`,
      description: product.caseStudy.summary,
      images: [ogImage],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} — Case Study | Waqar Ahmed`,
      description: product.caseStudy.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectCaseStudyPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const { previous, next } = getAdjacentProducts(slug);

  return (
    <main className="py-12 sm:py-16">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={2} />
            <span>Selected Work</span>
          </Link>

          <Link
            href="/projects"
            className="font-mono text-xs text-zinc-500 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
          >
            All {allProducts.length} products
          </Link>
        </div>

        {/* Editorial Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono">
              {product.category === 'client'
                ? product.clientName
                  ? `Client Product · ${product.clientName}`
                  : 'Client Product'
                : 'Founder Product'}
            </span>
            {product.approvalBrands && product.approvalBrands.length > 0 && (
              <>
                <span
                  aria-hidden="true"
                  className="text-zinc-300 dark:text-zinc-700"
                >
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  {product.approvalBrands.map((brand) => (
                    <ApprovalLogo
                      key={brand}
                      platform={brand}
                      className="size-4"
                    />
                  ))}
                  <span>{product.approvals?.join(' · ')}</span>
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl leading-[1.08] font-medium tracking-[-0.03em] text-[#09090B] sm:text-5xl dark:text-[#FAFAFA]">
                {product.name}
              </h1>
              <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {product.role}
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {product.caseStudy.summary}
              </p>
            </div>

            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex h-10 shrink-0 items-center gap-1.5 self-start rounded-full px-5 text-sm font-medium sm:self-auto"
            >
              <span>Visit live</span>
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </a>
          </div>
        </header>

        {/* Hairline 3-Column Metrics Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-black/[0.09] py-6 sm:grid-cols-3 dark:border-white/[0.09]">
          {product.caseStudy.highlights.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-xl font-medium tracking-[-0.02em] text-[#09090B] tabular-nums dark:text-[#FAFAFA]">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width Preview Stage */}
        <div className="mt-10">
          <ProductPreviewStage product={product} size="large" />
        </div>

        {/* Editorial Case Study Prose */}
        <div className="mt-12 space-y-12">
          <section className="grid grid-cols-1 gap-3 border-t border-black/[0.09] pt-8 sm:grid-cols-12 sm:gap-8 dark:border-white/[0.09]">
            <h2 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase sm:col-span-4 dark:text-zinc-400">
              Challenge
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-700 sm:col-span-8 dark:text-zinc-300">
              {product.caseStudy.challenge}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-3 border-t border-black/[0.09] pt-8 sm:grid-cols-12 sm:gap-8 dark:border-white/[0.09]">
            <h2 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase sm:col-span-4 dark:text-zinc-400">
              Architecture
            </h2>
            <ol className="space-y-4 sm:col-span-8">
              {product.caseStudy.architecture.map((decision, idx) => (
                <li
                  key={decision}
                  className="flex items-start gap-3.5 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{decision}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid grid-cols-1 gap-3 border-t border-black/[0.09] pt-8 sm:grid-cols-12 sm:gap-8 dark:border-white/[0.09]">
            <h2 className="font-mono text-xs tracking-[0.14em] text-zinc-500 uppercase sm:col-span-4 dark:text-zinc-400">
              Outcome &amp; Stack
            </h2>
            <div className="space-y-6 sm:col-span-8">
              <ul className="space-y-2.5">
                {product.caseStudy.impact.map((outcome) => (
                  <li
                    key={outcome}
                    className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    — {outcome}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/[0.09] px-3 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.1] dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-black/[0.09] pt-8 sm:grid-cols-2 dark:border-white/[0.09]"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group flex flex-col gap-1 transition-opacity hover:opacity-75"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <ArrowLeft className="size-3.5" strokeWidth={2} />
                <span>Previous</span>
              </span>
              <span className="text-base font-medium text-[#09090B] dark:text-[#FAFAFA]">
                {previous.name}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col items-start gap-1 transition-opacity hover:opacity-75 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>Next</span>
                <ArrowRight className="size-3.5" strokeWidth={2} />
              </span>
              <span className="text-base font-medium text-[#09090B] dark:text-[#FAFAFA]">
                {next.name}
              </span>
            </Link>
          )}
        </nav>
      </Container>
    </main>
  );
}
