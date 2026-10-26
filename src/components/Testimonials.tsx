"use client";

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
  title = 'What Studios Say',
  subtitle = 'Direct endorsements from creative directors, technical artists, and production leads who trust our craft.',
}: TestimonialsProps) {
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

        {/* Testimonials Grid */}
        <div className={`${styles.grid} ${compact ? styles.compactGrid : ''}`}>
          {items.map((item) => (
            <div
              key={item.id}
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
              <div>
                {/* Top: Star rating & Verified pill */}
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

                {/* Quote Text */}
                <div className={styles.quoteWrapper}>
                  <span className={styles.quoteMark} aria-hidden="true">&ldquo;</span>
                  <p className={styles.quoteText}>&ldquo;{item.quote}&rdquo;</p>
                </div>
              </div>

              {/* Author & Studio Info */}
              <div className={styles.authorRow}>
                <div
                  className={styles.avatar}
                  style={{
                    borderColor: item.accentColor
                      ? `${item.accentColor}66`
                      : 'rgba(255, 255, 255, 0.15)',
                    color: item.accentColor || '#fff',
                  }}
                >
                  {item.initials || item.author.slice(0, 2).toUpperCase()}
                </div>

                <div className={styles.authorMeta}>
                  <span className={styles.authorName}>{item.author}</span>
                  <span className={styles.authorRole}>
                    {item.role} &bull; <strong className={styles.authorCompany}>{item.company}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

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
