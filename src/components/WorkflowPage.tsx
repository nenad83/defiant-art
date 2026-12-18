"use client";

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import styles from './WorkflowPage.module.css';
import { PortfolioItem, PORTFOLIO_ITEMS } from '@/data/portfolioData';

const isVideoUrl = (url: string) => /\.(webm|mp4|ogg|mov)$/i.test(url);

interface WorkflowPageProps {
  item: PortfolioItem;
}

export default function WorkflowPage({ item }: WorkflowPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isTextExpanded, setIsTextExpanded] = useState(false);

  const images = item.workflowImages;
  const isLightboxOpen = lightboxIndex !== null;

  const toggleTextExpand = useCallback(() => {
    setIsTextExpanded((prev) => !prev);
  }, []);

  const openLightbox = useCallback((idx: number) => {
    setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevLightboxImg = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
  }, [images.length]);

  const nextLightboxImg = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightboxImg();
      if (e.key === 'ArrowRight') nextLightboxImg();
    };

    if (isLightboxOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen, closeLightbox, prevLightboxImg, nextLightboxImg]);

  // Find index for prev/next portfolio item navigation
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

        {/* Desktop Split Layout / Mobile Stacked Layout */}
        <div className={styles.portfolioLayout}>
          {/* LEFT COLUMN: Asset Images Gallery */}
          <div className={styles.leftColumn}>
            <div className={styles.galleryHeader}>
              <h2 className={styles.galleryTitle}>Asset Renders & Breakdown</h2>
              <p className={styles.gallerySubtitle}>
                {images.every(isVideoUrl)
                  ? `${images.length} cinematic video sequences. Click any video to inspect in detail.`
                  : `${images.length} high-resolution views. Click any render to inspect in detail.`}
              </p>
            </div>

            <div className={styles.imagesGrid}>
              {images.map((imgSrc, idx) => {
                const isVideo = isVideoUrl(imgSrc);
                return (
                  <div
                    key={idx}
                    className={styles.workflowCard}
                    onClick={() => openLightbox(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(idx);
                      }
                    }}
                  >
                    <div className={styles.imageContainer}>
                      {isVideo ? (
                        <video
                          src={imgSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                        />
                      ) : (
                        <img src={imgSrc} alt={`${item.title} render ${String(idx + 1).padStart(2, '0')}`} />
                      )}
                      <div className={styles.zoomHint}>
                        <span className={styles.zoomBadge}>
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                            {isVideo ? (
                              <polygon points="5 3 19 12 5 21 5 3" fill="currentColor"></polygon>
                            ) : (
                              <>
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                <line x1="11" y1="8" x2="11" y2="14"></line>
                                <line x1="8" y1="11" x2="14" y2="11"></line>
                              </>
                            )}
                          </svg>
                          {isVideo ? `Inspect Animation ${String(idx + 1).padStart(2, '0')}` : `Inspect Render ${String(idx + 1).padStart(2, '0')}`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Project Details & Text Content */}
          <div className={`${styles.rightColumn} ${isTextExpanded ? styles.expandedTextPanel : styles.collapsedTextPanel}`}>
            <div className={styles.stickyPanel}>
              {/* SECTION 1: HEADER */}
              <div className={styles.headerSection}>
                <div className={styles.badge}>Production Asset</div>
                <h1 className={styles.title}>{item.title}</h1>
                {item.subtitle && <div className={styles.subtitle}>{item.subtitle}</div>}
                {item.category && <div className={styles.category}>{item.category}</div>}
              </div>

              {/* SECTION 2: PROJECT OVERVIEW */}
              {item.projectOverview && (
                <div className={styles.infoBlock}>
                  <h3 className={styles.blockTitle}>Project Overview</h3>
                  <p className={styles.blockText}>{item.projectOverview}</p>
                </div>
              )}

              {/* SECTION 3: PRODUCTION */}
              {item.production && (
                <div className={styles.infoBlock}>
                  <h3 className={styles.blockTitle}>{item.productionTitle || 'Production'}</h3>
                  <p className={styles.blockText}>{item.production}</p>
                </div>
              )}

              {/* SECTION 4 (OPTIONAL): PROJECT SCOPE */}
              {item.projectScope && item.projectScope.length > 0 && (
                <div className={styles.infoBlock}>
                  <h3 className={styles.blockTitle}>{item.projectScopeTitle || 'Project Scope'}</h3>
                  <ul className={styles.scopeList}>
                    {item.projectScope.map((scopeItem, idx) => (
                      <li key={idx} className={styles.scopeItem}>
                        <span className={styles.scopeBullet} aria-hidden="true">▸</span>
                        <span>{scopeItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* SECTION 4: TECHNICAL SPECIFICATIONS */}
              {(item.technicalSpecs?.modeling || item.technicalSpecs?.texturing || item.technicalSpecs?.rendering || item.technicalSpecs?.optimization || item.technicalSpecs?.uvMapping || item.technicalSpecs?.production || item.technicalSpecs?.livery) && (
                <div className={styles.infoBlock}>
                  <h3 className={styles.blockTitle}>Technical Specifications</h3>

                  {/* Sub-specifications: Modeling, Livery, UV Mapping, Texturing, Rendering, Production, Optimization */}
                  <div className={styles.subSpecsGrid}>
                    {item.technicalSpecs.modeling && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.modelingTitle || 'Modeling'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.modeling}</p>
                      </div>
                    )}

                    {item.technicalSpecs.livery && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.liveryTitle || 'Livery Development'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.livery}</p>
                      </div>
                    )}

                    {item.technicalSpecs.uvMapping && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.uvMappingTitle || 'UV Mapping'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.uvMapping}</p>
                      </div>
                    )}

                    {item.technicalSpecs.texturing && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.texturingTitle || 'Texturing'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.texturing}</p>
                      </div>
                    )}

                    {item.technicalSpecs.rendering && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.renderingTitle || 'Rendering'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.rendering}</p>
                      </div>
                    )}

                    {item.technicalSpecs.production && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.productionTitle || 'Production'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.production}</p>
                      </div>
                    )}

                    {item.technicalSpecs.optimization && (
                      <div className={styles.subSpecCard}>
                        <div className={styles.subSpecHeader}>
                          <h4 className={styles.subSpecTitle}>{item.technicalSpecs.optimizationTitle || 'Optimization'}</h4>
                        </div>
                        <p className={styles.subSpecText}>{item.technicalSpecs.optimization}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SECTION 5: RESULT */}
              {item.result && (
                <div className={styles.infoBlock}>
                  <h3 className={styles.blockTitle}>{item.resultTitle || 'Result'}</h3>
                  <p className={styles.blockText}>{item.result}</p>
                </div>
              )}
            </div>

            {/* Mobile Expand/Collapse Control with Fade Overlay */}
            {Boolean(item.projectOverview || item.production || item.result || item.technicalSpecs?.modeling) && (
              <div className={styles.mobileExpandContainer}>
                <button
                  className={styles.seeMoreBtn}
                  onClick={toggleTextExpand}
                  aria-label={isTextExpanded ? "Show Less Details" : "Show More Details"}
                >
                  {isTextExpanded ? (
                    <>
                      See Less
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="18 15 12 9 6 15"></polyline>
                      </svg>
                    </>
                  ) : (
                    <>
                      See More
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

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

      {/* Interactive Lightbox Modal */}
      <div
        className={`${styles.lightboxOverlay} ${isLightboxOpen ? styles.activeOverlay : ''}`}
        onClick={closeLightbox}
      >
        <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close Lightbox">
            ✕
          </button>

          {images.length > 1 && (
            <>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxNavPrev}`}
                onClick={prevLightboxImg}
                aria-label="Previous Image"
              >
                ❮
              </button>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxNavNext}`}
                onClick={nextLightboxImg}
                aria-label="Next Image"
              >
                ❯
              </button>
            </>
          )}

          {isLightboxOpen && (
            isVideoUrl(images[lightboxIndex]) ? (
              <video
                src={images[lightboxIndex]}
                autoPlay
                loop
                muted
                controls
                playsInline
                className={styles.lightboxVideo}
              />
            ) : (
              <img
                src={images[lightboxIndex]}
                alt={`${item.title} render ${lightboxIndex + 1}`}
                className={styles.lightboxImg}
              />
            )
          )}

          {isLightboxOpen && (
            <div className={styles.lightboxCaption}>
              {item.title} — {String(lightboxIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


