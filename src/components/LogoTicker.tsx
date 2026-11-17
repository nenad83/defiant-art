"use client";

import styles from './LogoTicker.module.css';

interface ExperienceItem {
  title: string;
  role: string;
  credit: string;
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: 'Drive Beyond Horizons',
    role: '3D Vehicle Production',
    credit: 'Via Sentient Art',
  },
  {
    title: 'RaceRoom',
    role: '3D Vehicle Production',
    credit: 'Via Sim Sector Studios',
  },
  {
    title: 'Genesis Magma',
    role: 'Automotive CGI',
    credit: 'Via Obsidian Entertainment',
  },
  {
    title: 'Banzai Collection',
    role: 'Vehicle Digital Twin',
    credit: 'Via Obspheria.ai (formerly OVRLAY)',
  },
  {
    title: 'RendezVerse AR/VR',
    role: 'AR/VR Environments & Digital Experience',
    credit: 'Via RendezVerse',
  },
];

export default function LogoTicker() {
  // Repeating the items so the continuous marquee has two identical halves
  // Each half contains 3 full sets (15 items per half, 30 items total)
  // Guarantees a perfectly seamless loop with -50% translateX animation across any screen width
  const halfSet = [...EXPERIENCE_ITEMS, ...EXPERIENCE_ITEMS, ...EXPERIENCE_ITEMS];
  const duplicatedItems = [...halfSet, ...halfSet];

  return (
    <section className={styles.tickerSection} aria-label="Experience Behind Defiant Art">
      <div className={styles.container}>
        <h2 className={styles.title}>Experience Behind Defiant Art</h2>
      </div>

      <div className={styles.marqueeContainer}>
        <div className={styles.track}>
          {duplicatedItems.map((item, index) => (
            <div key={index} className={styles.experienceItem}>
              <span className={styles.itemTitle}>{item.title}</span>
              <span className={styles.itemRole}>{item.role}</span>
              <span className={styles.itemCredit}>{item.credit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
