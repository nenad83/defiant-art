"use client";

import Link from 'next/link';
import styles from './PortfolioGallery.module.css';
import { PORTFOLIO_ITEMS } from '@/data/portfolioData';

interface PortfolioGalleryProps {
  /** Number of items to display (default: 8 for home, 12 for portfolio page) */
  itemCount?: number;
  /** Whether to show the section header (title + badge + description) */
  showHeader?: boolean;
}

export default function PortfolioGallery({ itemCount = 8, showHeader = true }: PortfolioGalleryProps) {
  const items = PORTFOLIO_ITEMS.slice(0, itemCount);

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

        <div className={styles.grid}>
          {items.map((item) => (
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
      </div>
    </section>
  );
}

