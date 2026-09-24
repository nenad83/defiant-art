"use client";

import Image from 'next/image';
import Link from 'next/link';
import Header from './Header';
import styles from './AboutPage.module.css';

const CHECKLIST = [
  'We challenge the boundaries of quality',
  'We design the most suited pipeline for you',
  'We leverage cutting-edge technology',
  'We optimize customer care',
  'We check and beta-test each asset before submission',
  'We provide continuous project management support',
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'First contact, briefing, meetings & project analysis.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Research, studies, moodboard & first exchange.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Production & reporting — layout, texturing, lighting, rendering.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Deliverables, meetings, editing, project completion & handover.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Header />

      {/* ===  Hero Banner  === */}
      <section className={styles.heroBanner}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>About us</h1>
          <div className={styles.heroWatermark}>About</div>
        </div>
      </section>

      {/* ===  About Description + Checklist  === */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Who We Are</h2>
            <div className={styles.sectionBadge}>About</div>
          </div>

          <p className={styles.aboutText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>

          <div className={styles.checkList}>
            {CHECKLIST.map((item, i) => (
              <div key={i} className={styles.checkItem}>
                <span className={styles.checkIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===  Process Steps  === */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Process</h2>
            <div className={styles.sectionBadge}>Process</div>
          </div>

          <div className={styles.processGrid}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={`${styles.processCard} glass`}>
                <div className={styles.processNumber}>{step.number}</div>
                <div className={styles.processIcon}>{step.icon}</div>
                <p className={styles.processTitle}>{step.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* ===  Get In Touch  === */}
      <section className={styles.touchSection}>
        <div className={styles.touchInner}>
          <h2 className={styles.touchTitle}>Ready to elevate your project?</h2>
          <p className={styles.touchText}>
            Whether you&apos;re launching something new or leveling up an existing product, our team is here to help. Drop us a line and let&apos;s explore how we can craft something extraordinary together.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Get in touch with us
            <span className={styles.ctaIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <div className={styles.divider} />

      {/* ===  Our Studio  === */}
      <section className={styles.studioSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Studio</h2>
            <div className={styles.sectionBadge}>Studio</div>
          </div>

          <div className={styles.studioGrid}>
            <div className={styles.studioImgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/800/600?random=20"
                alt="Our studio space"
                className={styles.studioImg}
              />
            </div>

            <div className={styles.studioInfo}>
              <span className={styles.studioLabel}>Where Creativity Lives</span>
              <h3 className={styles.studioTitle}>The Studio</h3>
              <p className={styles.studioText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p className={styles.studioText}>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
