"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './PortfolioPage.module.css';
import PortfolioGallery from './PortfolioGallery';
import { PORTFOLIO_CATEGORIES } from '@/data/portfolioData';

function PortfolioPageContent() {
  const searchParams = useSearchParams();
  const categoryQuery = searchParams.get('category');

  const activeCategory = categoryQuery
    ? PORTFOLIO_CATEGORIES.find(
        (c) =>
          c.slug.toLowerCase() === categoryQuery.toLowerCase() ||
          c.id.toLowerCase() === categoryQuery.toLowerCase()
      )
    : null;

  const isFiltered = Boolean(activeCategory && activeCategory.slug !== 'all');
  const title = isFiltered && activeCategory ? activeCategory.label : 'Asset Portfolio';

  return (
    <div className={styles.portfolioPage}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            {isFiltered ? 'Category' : 'Our Work'}
          </div>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroSubtitle}>
            {isFiltered
              ? `Explore our featured production assets for ${title}.`
              : 'Browse our complete collection of game-ready 3D assets — meticulously crafted, production-proven, and ready for your next project.'}
          </p>
        </div>
      </section>

      {/* Full Portfolio Gallery */}
      <PortfolioGallery itemCount={24} showHeader={false} />
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense fallback={<div className={styles.portfolioPage} />}>
      <PortfolioPageContent />
    </Suspense>
  );
}
