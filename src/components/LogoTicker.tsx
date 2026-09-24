"use client";

import styles from './LogoTicker.module.css';

// Highly-stylized fictional AAA game development and art studios
const PARTNER_LOGOS = [
  {
    name: 'Nexus Interactive',
    svg: (
      <svg viewBox="0 0 200 50" fill="currentColor" className={styles.logoImg} aria-hidden="true">
        {/* Modern angular logo symbol + text */}
        <polygon points="15,10 35,10 40,25 35,40 15,40 20,25" fill="var(--color-primary)" opacity="0.85" />
        <polygon points="20,10 30,10 25,25" fill="#fff" />
        <text x="55" y="32" fontFamily="var(--font-main)" fontSize="18" fontWeight="800" letterSpacing="0.05em">NEXUS</text>
        <text x="122" y="32" fontFamily="var(--font-main)" fontSize="14" fontWeight="300" opacity="0.6">GAMES</text>
      </svg>
    )
  },
  {
    name: 'Apex Studios',
    svg: (
      <svg viewBox="0 0 200 50" fill="currentColor" className={styles.logoImg} aria-hidden="true">
        {/* Triangle apex symbol + text */}
        <polygon points="25,8 42,38 8,38" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="miter" />
        <polygon points="25,18 35,34 15,34" fill="var(--color-primary)" />
        <text x="58" y="32" fontFamily="var(--font-main)" fontSize="18" fontWeight="800" letterSpacing="0.08em">APEX</text>
        <text x="108" y="32" fontFamily="var(--font-main)" fontSize="14" fontWeight="400" opacity="0.6">STUDIOS</text>
      </svg>
    )
  },
  {
    name: 'Titan Engine',
    svg: (
      <svg viewBox="0 0 200 50" fill="currentColor" className={styles.logoImg} aria-hidden="true">
        {/* Shield / letter T logo */}
        <path d="M10,12 L36,12 L36,18 L26,18 L26,38 L20,38 L20,18 L10,18 Z" fill="#fff" />
        <path d="M38,12 L44,12 L44,22 L38,22 Z" fill="var(--color-primary)" />
        <text x="58" y="32" fontFamily="var(--font-main)" fontSize="18" fontWeight="800" letterSpacing="0.05em">TITAN</text>
        <text x="114" y="32" fontFamily="var(--font-main)" fontSize="14" fontWeight="300" opacity="0.6">ENGINE</text>
      </svg>
    )
  },
  {
    name: 'Vanguard Interactive',
    svg: (
      <svg viewBox="0 0 200 50" fill="currentColor" className={styles.logoImg} aria-hidden="true">
        {/* Chevron arrow badge */}
        <polyline points="10,14 24,25 10,36" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeLinecap="round" />
        <polyline points="20,14 34,25 20,36" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <text x="48" y="32" fontFamily="var(--font-main)" fontSize="18" fontWeight="800" letterSpacing="0.05em">VANGUARD</text>
      </svg>
    )
  },
  {
    name: 'Eclipse Games',
    svg: (
      <svg viewBox="0 0 200 50" fill="currentColor" className={styles.logoImg} aria-hidden="true">
        {/* Double overlapping circle logo */}
        <circle cx="20" cy="25" r="14" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="28" cy="25" r="12" fill="var(--color-primary)" opacity="0.8" />
        <text x="54" y="32" fontFamily="var(--font-main)" fontSize="18" fontWeight="800" letterSpacing="0.05em">ECLIPSE</text>
        <text x="130" y="32" fontFamily="var(--font-main)" fontSize="14" fontWeight="300" opacity="0.6">GAMES</text>
      </svg>
    )
  }
];

export default function LogoTicker() {
  // Duplicate the list of logos to create a seamless infinite scrolling effect
  const duplicatedLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section className={styles.tickerSection}>
      <div className={styles.container}>
        <h3 className={styles.title}>Trusted by AAA Studios & Partners</h3>
      </div>
      
      <div className={styles.marqueeContainer}>
        <div className={styles.track}>
          {duplicatedLogos.map((logo, index) => (
            <div key={index} className={styles.logoItem} title={logo.name}>
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
