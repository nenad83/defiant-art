"use client";

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './PortfolioGallery.module.css';
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '@/data/portfolioData';

interface PortfolioGalleryProps {
  /** Number of items to display (default: 8 for home, 12 for portfolio page) */
  itemCount?: number;
  /** Whether to show the section header (title + badge + description) */
  showHeader?: boolean;
}

function PortfolioGalleryInner({ itemCount = 12, showHeader = true }: PortfolioGalleryProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const getMatchedCategory = (param: string | null) => {
    if (!param) return 'all';
    const matched = PORTFOLIO_CATEGORIES.find(
      (c) =>
        c.slug.toLowerCase() === param.toLowerCase() ||
        c.id.toLowerCase() === param.toLowerCase()
    );
    return matched ? matched.slug : 'all';
  };

  const [activeCategory, setActiveCategory] = useState<string>(() =>
    getMatchedCategory(searchParams.get('category'))
  );

  // Sync category with URL query param (?category=...)
  useEffect(() => {
    setActiveCategory(getMatchedCategory(searchParams.get('category')));
  }, [searchParams]);

  const handleCategoryClick = (slug: string) => {
    setActiveCategory(slug);
    if (slug === 'all') {
      router.replace('/portfolio', { scroll: false });
    } else {
      router.replace(`/portfolio?category=${slug}`, { scroll: false });
    }
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return PORTFOLIO_ITEMS.slice(0, itemCount);
    }
    return PORTFOLIO_ITEMS.filter((item) => item.categorySlug === activeCategory);
  }, [activeCategory, itemCount]);

  return (
    <section id="portfolio-gallery" className={styles.gallery}>
      <div className={styles.container}>
        {showHeader && (
          <>
            <div className={styles.header}>
              <h2 className={styles.title}>Asset Portfolio</h2>
              <div className={styles.badge}>Portfolio</div>
            </div>

            <p className={styles.description}>
              Explore our collection of high-fidelity game-ready assets, from weapons and vehicles to creatures and props — each crafted to AAA standards.
            </p>
          </>
        )}

        {/* Category Filter Tabs */}
        <div className={styles.filterBar} role="tablist" aria-label="Portfolio Categories">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const count =
              cat.slug === 'all'
                ? PORTFOLIO_ITEMS.length
                : PORTFOLIO_ITEMS.filter((item) => item.categorySlug === cat.slug).length;

            const isActive = activeCategory === cat.slug;

            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryClick(cat.slug)}
                className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                type="button"
              >
                <span>{cat.label}</span>
                <span className={styles.filterCount}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No projects in this category yet. Check back soon!</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredItems.map((item) => (
              <Link
                key={item.id}
                href={`/portfolio/${item.id}`}
                className={styles.folderCard}
                aria-label={`View ${item.title} Workflow`}
              >
                {/* Image Layer */}
                <div className={styles.imageContainer}>
                  <img src={item.src} alt={item.title} />
                </div>

                {/* Gradient overlay (blends from left) */}
                <div className={styles.folderFlap} />
                <span className={styles.flapLabel}>{item.title}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function PortfolioGallery(props: PortfolioGalleryProps) {
  return (
    <Suspense
      fallback={
        <section className={styles.gallery}>
          <div className={styles.container}>
            <div className={styles.filterBarPlaceholder} />
          </div>
        </section>
      }
    >
      <PortfolioGalleryInner {...props} />
    </Suspense>
  );
}
