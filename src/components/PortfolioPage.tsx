"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './PortfolioPage.module.css';
import PortfolioGallery from './PortfolioGallery';
import { PORTFOLIO_CATEGORIES, getCategoryBySlug } from '@/data/portfolioData';

function PortfolioPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const resolveSlug = (param: string | null) => {
    if (!param) return 'all';
    const cat = getCategoryBySlug(param);
    return cat ? cat.slug : 'all';
  };

  const [activeCategorySlug, setActiveCategorySlug] = useState<string>(() =>
    resolveSlug(searchParams.get('category'))
  );

  useEffect(() => {
    setActiveCategorySlug(resolveSlug(searchParams.get('category')));
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setActiveCategorySlug(slug);
    if (slug === 'all') {
      router.replace('/portfolio', { scroll: false });
    } else {
      router.replace(`/portfolio?category=${slug}`, { scroll: false });
    }
  };

  const activeCategory = getCategoryBySlug(activeCategorySlug);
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

          {activeCategory?.heroDescription ? (
            <div className={styles.heroDescriptionBlock}>
              {activeCategory.heroLead && (
                <p className={styles.heroLead}>{activeCategory.heroLead}</p>
              )}
              <div className={styles.heroParagraphs}>
                {activeCategory.heroDescription.map((paragraph, index) => (
                  <p key={index} className={styles.heroParagraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <p className={styles.heroSubtitle}>
              {isFiltered
                ? `Explore our featured production assets for ${title}.`
                : 'Browse our complete collection of game-ready 3D assets — meticulously crafted, production-proven, and ready for your next project.'}
            </p>
          )}
        </div>
      </section>

      {/* Full Portfolio Gallery */}
      <PortfolioGallery
        itemCount={36}
        showHeader={false}
        activeCategory={activeCategorySlug}
        onCategoryChange={handleCategoryChange}
      />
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
