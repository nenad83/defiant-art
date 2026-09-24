"use client";

import styles from './PortfolioPage.module.css';
import PortfolioGallery from './PortfolioGallery';

export default function PortfolioPage() {
  return (
    <div className={styles.portfolioPage}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>Our Work</div>
          <h1 className={styles.heroTitle}>Asset Portfolio</h1>
          <p className={styles.heroSubtitle}>
            Browse our complete collection of game-ready 3D assets — meticulously crafted, production-proven, and ready for your next project.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Assets Delivered</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Game Titles</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>AAA</span>
              <span className={styles.statLabel}>Quality Standard</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full Portfolio Gallery — 12 items (3 rows × 4) */}
      <PortfolioGallery itemCount={12} showHeader={false} />
    </div>
  );
}
