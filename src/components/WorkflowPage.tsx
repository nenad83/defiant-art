"use client";

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import styles from './WorkflowPage.module.css';
import { PortfolioItem, PORTFOLIO_ITEMS } from '@/data/portfolioData';

interface WorkflowPageProps {
  item: PortfolioItem;
}

const WORKFLOW_STAGES = [
  {
    step: 'STAGE 01',
    title: 'High-Poly Sculpting & Concept',
    description: 'Detailed anatomical sculpting, hard-surface beveling, and primary shape language established in ZBrush.',
  },
  {
    step: 'STAGE 02',
    title: 'Low-Poly Topology & UV Mapping',
    description: 'Optimized game-ready subdivision wireframe mesh engineered for real-time engine performance and clean deformation.',
  },
  {
    step: 'STAGE 03',
    title: 'PBR Texturing & Engine Shading',
    description: 'Multi-layered PBR materials with realistic surface roughness, metallic weathering, and emissive decal accents.',
  },
];

export default function WorkflowPage({ item }: WorkflowPageProps) {
  const [lightboxImg, setLightboxImg] = useState<{ isOpen: boolean; src: string; caption: string }>({
    isOpen: false,
    src: '',
    caption: '',
  });

  const openLightbox = useCallback((src: string, caption: string) => {
    setLightboxImg({ isOpen: true, src, caption });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImg({ isOpen: false, src: '', caption: '' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    if (lightboxImg.isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxImg.isOpen, closeLightbox]);

  // Find index for next/previous navigation
  const currentIndex = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
  const prevItem = PORTFOLIO_ITEMS[(currentIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length];
  const nextItem = PORTFOLIO_ITEMS[(currentIndex + 1) % PORTFOLIO_ITEMS.length];

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.inner}>
        {/* Breadcrumb / Back Button */}
        <div className={styles.breadcrumb}>
          <Link href="/portfolio" className={styles.backBtn}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Portfolio
          </Link>
        </div>

        {/* Hero Banner for Asset */}
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroContent}>
            <div className={styles.badge}>Production Workflow</div>
            <h1 className={styles.title}>{item.title}</h1>
            <div className={styles.category}>{item.category}</div>
            <p className={styles.description}>{item.description}</p>

            {/* Technical Specs */}
            <div className={styles.specGrid}>
              <div className={styles.specItem}>
                <span className={styles.specLabel}>Poly Count</span>
                <span className={styles.specValue}>{item.polyCount}</span>
              </div>
              <div className={styles.specItem}>
                <span className={styles.specLabel}>Texture Resolution</span>
                <span className={styles.specValue}>{item.textureRes}</span>
              </div>
              <div className={styles.specItem}>
                <span className={styles.specLabel}>Software Stack</span>
                <span className={styles.specValue}>{item.software}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Workflow Images Section */}
        <section className={styles.workflowSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Asset Creation Breakdown</h2>
            <p className={styles.sectionSubtitle}>
              Explore the multi-stage production pipeline for {item.title}. Click any image stage for high-resolution inspection.
            </p>
          </div>

          <div className={styles.workflowStack}>
            {item.workflowImages.map((imgSrc, idx) => (
              <div
                key={idx}
                className={styles.workflowCard}
                onClick={() => openLightbox(imgSrc, `${item.title} — Image 0${idx + 1}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(imgSrc, `${item.title} — Image 0${idx + 1}`);
                  }
                }}
              >
                <div className={styles.imageContainer}>
                  <img src={imgSrc} alt={`${item.title} Image 0${idx + 1}`} />
                  <div className={styles.zoomHint}>
                    <span className={styles.zoomBadge}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        <line x1="11" y1="8" x2="11" y2="14"></line>
                        <line x1="8" y1="11" x2="14" y2="11"></line>
                      </svg>
                      Inspect Image
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className={styles.bottomNav}>
          <Link href={`/portfolio/${prevItem.id}`} className={styles.navLink}>
            ← Prev: {prevItem.title}
          </Link>
          <Link href="/portfolio" className={styles.navLink}>
            All Portfolio Assets
          </Link>
          <Link href={`/portfolio/${nextItem.id}`} className={styles.navLink}>
            Next: {nextItem.title} →
          </Link>
        </div>
      </main>

      {/* Lightbox Modal */}
      <div
        className={`${styles.lightboxOverlay} ${lightboxImg.isOpen ? styles.activeOverlay : ''}`}
        onClick={closeLightbox}
      >
        <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close Lightbox">
            ✕
          </button>
          {lightboxImg.src && (
            <img src={lightboxImg.src} alt={lightboxImg.caption} className={styles.lightboxImg} />
          )}
          <div className={styles.lightboxCaption}>{lightboxImg.caption}</div>
        </div>
      </div>
    </div>
  );
}
