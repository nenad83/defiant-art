"use client";

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import ServiceImageSlider from '@/components/ServiceImageSlider';
import { SERVICES_DATA } from '@/data/servicesData';
import styles from './ServicesPage.module.css';

const isVideoUrl = (url?: string) => Boolean(url && /\.(webm|mp4|ogg|mov)$/i.test(url));

export default function ServicesPage() {
  // Intersection Observer to trigger the scroll-reveal effect on each service row
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.inView);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    const rows = document.querySelectorAll(`.${styles.serviceRow}`);
    rows.forEach((row) => observer.observe(row));

    // Handle initial and dynamic anchor hash scroll
    const scrollToHash = () => {
      if (window.location.hash) {
        const hashId = window.location.hash.replace('#', '');
        const targetEl = document.getElementById(hashId);
        if (targetEl) {
          targetEl.classList.add(styles.inView);
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }
      }
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <div className={styles.page}>
      {/* Global Navigation Header */}
      <Header />

      {/* ====================================================================
          VIDEO HERO (FrontEndTurn.webm continuous loop)
          ==================================================================== */}
      <section className={styles.hero}>
        <div className={styles.videoWrapper}>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={styles.heroVideo}
          >
            <source src="/videos/ServicesMainPageVideo_LOOP.webm" type="video/webm" />
          </video>
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>Core Capabilities</span>
          </div>

          <h1 className={styles.heroTitle}>Creative 3D Production</h1>

          <p className={styles.heroSubtitle}>
            End-to-end 3D solutions engineered for AAA game franchises, next-gen automotive visualizations, industrial products, and immersive digital environments.
          </p>

          <div className={styles.heroActions}>
            <a href="#services-list" className={styles.exploreBtn}>
              <span>Explore Specializations</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.exploreBtnIcon}
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>

            <Link href="/contact" className={styles.contactBtn}>
              <span>Get In Touch</span>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a href="#services-list" className={styles.scrollDown} aria-label="Scroll to services">
          <span>SCROLL</span>
          <div className={styles.scrollLine} />
        </a>
      </section>

      {/* ====================================================================
          SERVICES LIST (Stacked one below another with scroll reveal)
          ==================================================================== */}
      <section id="services-list" className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>Services</div>
            <span className={styles.sectionTag}>What We Do</span>
            <h2 className={styles.sectionTitle}>Our Production Capabilities</h2>
            <p className={styles.sectionDesc}>
              Every asset we deliver is guided by the same core principle: art and engineering treated as one process. Precision topology, life-like PBR shaders, and strict performance optimization.
            </p>
          </div>

          <div className={styles.servicesStack}>
            {SERVICES_DATA.map((service, index) => {
              const isReverse = index % 2 === 1;

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`${styles.serviceRow} ${isReverse ? styles.reverseRow : ''}`}
                  style={
                    {
                      '--card-accent': service.accentColor,
                      '--card-glow': service.accentGlow,
                    } as React.CSSProperties
                  }
                >
                  {/* Media Column (Image with hover & corner details) */}
                  <div className={styles.mediaCol}>
                    <Link
                      href={service.href}
                      className={`${styles.mediaCard} glass`}
                      aria-label={`View ${service.fullTitle} portfolio`}
                    >
                      <div className={styles.imageWrapper}>
                        {service.images && service.images.length > 1 ? (
                          <ServiceImageSlider
                            images={service.images}
                            alt={service.fullTitle}
                          />
                        ) : isVideoUrl(service.video || service.image) ? (
                          <video
                            src={service.video || service.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className={styles.cardVideo}
                          />
                        ) : (
                          <Image
                            src={service.image}
                            alt={service.fullTitle}
                            fill
                            sizes="(max-width: 860px) 100vw, 600px"
                            className={styles.cardImage}
                          />
                        )}
                      </div>
                      <div className={styles.cardOverlay} />

                      {/* Bottom-right Explore Pill */}
                      <div className={styles.cardExplorePill}>
                        <span>View Portfolio</span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </Link>
                  </div>

                  {/* Text Column */}
                  <div className={styles.textCol}>
                    <div className={styles.titleWrapper}>
                      <span className={styles.itemTitleLine1}>{service.titleLine1}</span>
                      <span className={styles.itemTitleLine2}>{service.titleLine2}</span>
                    </div>

                    {service.lead && <p className={styles.itemLead}>{service.lead}</p>}

                    {service.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className={styles.paragraph}>
                        {p}
                      </p>
                    ))}

                    {/* Features capability tags */}
                    {service.features && service.features.length > 0 && (
                      <div className={styles.featuresGrid}>
                        {service.features.map((feature, fIdx) => (
                          <span key={fIdx} className={styles.featurePill}>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={styles.featureCheck}
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Explore Category Button */}
                    <Link href={service.href} className={styles.itemCta}>
                      <span>Explore Category</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.itemCtaIcon}
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          BOTTOM CALL TO ACTION
          ==================================================================== */}
      <section className={styles.bottomCtaSection}>
        <div className={`${styles.bottomCtaCard} glass`}>
          <h2 className={styles.bottomCtaTitle}>Ready to elevate your project?</h2>
          <p className={styles.bottomCtaDesc}>
            Whether you need a dedicated co-development unit, bespoke hero vehicle models, or complete world environments, our team is ready to deliver.
          </p>

          <div className={styles.bottomCtaButtons}>
            <Link href="/contact" className={styles.ctaPrimaryBtn}>
              <span>Start A Project</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="16"
                height="16"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            <Link href="/portfolio" className={styles.ctaSecondaryBtn}>
              <span>Browse All Assets</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
