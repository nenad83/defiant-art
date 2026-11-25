"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import styles from './Testimonials.module.css';
import { TESTIMONIALS, Testimonial } from '@/data/testimonialsData';

interface TestimonialsProps {
  items?: Testimonial[];
  compact?: boolean;
  showCta?: boolean;
  title?: string;
  subtitle?: string;
}

export default function Testimonials({
  items = TESTIMONIALS,
  compact = false,
  showCta = true,
  title = 'What Clients Say',
  subtitle = "Letters of recommendation and testimonials from clients, collaborators, and industry professionals we've had the pleasure of working with throughout our creative journey.",
}: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Repeat items 3 times so the track can smoothly scroll by 1 card forward and loop continuously
  const displayItems = [...items, ...items, ...items];

  const handleNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    if (currentIndex <= 0) {
      // Seamlessly jump to items.length without animation, then transition backward to items.length - 1
      setIsTransitioning(false);
      setCurrentIndex(items.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(items.length - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, items.length]);

  // Seamless loop reset when we reach the end of the first duplicate block
  const handleTransitionEnd = () => {
    if (currentIndex >= items.length) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex % items.length);
    }
  };

  // Auto-scroll by 1 card forward every 5 seconds (5000ms), paused on hover
  useEffect(() => {
    if (items.length <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [items.length, isPaused, handleNext]);

  const onManualNav = (action: () => void) => {
    action();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      onManualNav(handleNext);
    } else if (diff < -50) {
      onManualNav(handlePrev);
    }
    touchStartXRef.current = null;
  };

  // Active dot index mapped into 0..items.length-1
  const activeDotIndex = currentIndex % items.length;

  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <div className={styles.ambientGlow} />

      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.headerRow}>
            <div>
              <h2 className={styles.title}>{title}</h2>
              <div className={styles.badge}>Reviews</div>
              <p className={styles.description}>{subtitle}</p>
            </div>

            {/* Upwork / Verification Trust Seal */}
            <div className={styles.trustHighlight}>
              <div className={styles.trustScore}>
                <span>★ 5.0</span> Studio Rating
              </div>
              <div className={styles.trustText}>
                100% Job Success • Top Rated Plus
              </div>
            </div>
          </div>
        </div>

        {/* 3-Card Carousel Container with Arrow Navigation */}
        <div
          className={styles.sliderContainer}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Previous Arrow Button */}
          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.arrowBtn} ${styles.prevBtn}`}
              onClick={() => onManualNav(handlePrev)}
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {/* Slider Viewport (shows 3 cards simultaneously on desktop) */}
          <div className={styles.sliderViewport}>
            <div
              className={styles.sliderTrack}
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc(-1 * ${currentIndex} * ((100% - (var(--cards-per-view) - 1) * var(--gap)) / var(--cards-per-view) + var(--gap))))`,
                transition: isTransitioning ? 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
              }}
            >
              {displayItems.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className={styles.slide}>
                  <div
                    className={`${styles.card} glass`}
                    style={
                      {
                        '--card-accent': item.accentColor || 'var(--color-primary)',
                        '--card-glow': item.accentColor
                          ? `${item.accentColor}33`
                          : 'rgba(6, 182, 212, 0.2)',
                      } as React.CSSProperties
                    }
                  >
                    {/* Top: Star rating & Verified pill */}
                    <div className={styles.cardHeader}>
                      <div className={styles.cardTop}>
                        <div className={styles.rating} aria-label={`${item.rating} out of 5 stars`}>
                          {[...Array(item.rating)].map((_, i) => (
                            <svg
                              key={i}
                              viewBox="0 0 24 24"
                              className={styles.starIcon}
                              aria-hidden="true"
                            >
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>

                        {item.verified && (
                          <span className={styles.verifiedBadge}>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={styles.verifiedIcon}
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {item.source}
                          </span>
                        )}
                      </div>

                      {/* Project Tag */}
                      {item.project && (
                        <div className={styles.projectTag}>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={styles.projectIcon}
                          >
                            <polygon points="12 2 2 7 12 12 22 7 12 2" />
                            <polyline points="2 17 12 22 22 17" />
                            <polyline points="2 12 12 17 22 12" />
                          </svg>
                          <span>{item.project}</span>
                        </div>
                      )}
                    </div>

                    {/* Quote Text (Vertically Centered) */}
                    <div className={styles.quoteWrapper}>
                      <div className={styles.quoteInner}>
                        <span className={styles.quoteMark} aria-hidden="true">&ldquo;</span>
                        <p className={styles.quoteText}>{item.quote}</p>
                      </div>
                    </div>

                    {/* Author & Studio Info */}
                    <div className={styles.authorRow}>
                      <div className={styles.authorMeta}>
                        <span className={styles.authorName}>{item.author}</span>
                        {item.role && <span className={styles.authorRole}>{item.role}</span>}
                        {item.company && <span className={styles.authorCompany}>{item.company}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Arrow Button */}
          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.arrowBtn} ${styles.nextBtn}`}
              onClick={() => onManualNav(handleNext)}
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>

        {/* Dot Indicators */}
        {items.length > 1 && (
          <div className={styles.dots}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === activeDotIndex ? styles.activeDot : ''}`}
                onClick={() =>
                  onManualNav(() => {
                    setIsTransitioning(true);
                    setCurrentIndex(i);
                  })
                }
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* Optional Call To Action banner */}
        {showCta && (
          <div className={`${styles.ctaBanner} glass`}>
            <div className={styles.ctaContent}>
              <h3 className={styles.ctaTitle}>Ready to start your next 3D production?</h3>
              <p className={styles.ctaDesc}>
                Whether you need high-fidelity vehicle assets, game-ready environments, or complete co-development support, we deliver on time and to exact technical specifications.
              </p>
            </div>

            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.ctaButton}>
                <span>Get In Touch</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.ctaButtonIcon}
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <Link href="/portfolio" className={styles.ctaSecondary}>
                <span>Browse Portfolio</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
