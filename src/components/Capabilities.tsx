"use client";

import styles from './Capabilities.module.css';

const STATS = [
  {
    id: 'complexity',
    number: '150K+',
    title: 'Asset Complexity Limit',
    desc: 'Average polygon limit optimized for AAA sub-division hero assets and next-gen hardware.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  },
  {
    id: 'compliance',
    number: '99.8%',
    title: 'Target Frame-Budget',
    desc: 'Rigorous optimization standard, ensuring zero frame drops or memory overages on final targets.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  },
  {
    id: 'experience',
    number: '50+',
    title: 'AAA Shipped Titles',
    desc: 'Co-development and art-outsourcing support provided across industry-leading franchises.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
        <path d="M12 2a6 6 0 0 0-6 6v3.5c0 1.63 1 3.06 2.5 3.66h7c1.5-.6 2.5-2.03 2.5-3.66V8a6 6 0 0 0-6-6z" />
      </svg>
    )
  },
  {
    id: 'savings',
    number: '4.8ms',
    title: 'Render Time Savings',
    desc: 'Average engine frame-time reduction achieved via custom LOD scripts and material consolidation.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  }
];

const TOOLS = [
  {
    id: 'unreal',
    name: 'Unreal Engine 5',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 5.5c-3.6 0-6.5 2.9-6.5 6.5s2.9 6.5 6.5 6.5 6.5-2.9 6.5-6.5-2.9-6.5-6.5-6.5zm2.8 7.8c-.3.7-.8 1.2-1.6 1.4-.8.2-1.5-.1-1.9-.6l-.4-.6v1.2c0 .3-.2.4-.4.4h-.4c-.3 0-.4-.1-.4-.4v-4c0-.3.1-.4.4-.4h.4c.3 0 .4.1.4.4v1.4c.4-.6 1-.9 1.8-.8.7.1 1.3.6 1.6 1.3.3.7.3 1.6.2 2.3-.1-.3-.2-.6-.2-.9zm-1.6-1.3c.2-.4.1-1-.3-1.3-.4-.3-.9-.3-1.2.1v2.3c.3.3.8.3 1.2.1.3-.2.4-.8.3-1.2z" />
      </svg>
    )
  },
  {
    id: 'unity',
    name: 'Unity 3D',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2L2 7.8v8.4L12 22l10-5.8V7.8L12 2zm1 3.5l6.5 3.8-3.2 1.8-6.5-3.8 3.2-1.8zm-8 4.6l6.5 3.8v7.6L5 17.7v-7.6zm10 11.4v-7.6l6.5-3.8v7.6l-6.5 3.8z"/>
      </svg>
    )
  },
  {
    id: 'maya',
    name: 'Autodesk Maya',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M2 3h5l5 10 5-10h5v18h-4V8.5L13 18h-2L6 8.5V21H2V3z"/>
      </svg>
    )
  },
  {
    id: 'houdini',
    name: 'SideFX Houdini',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14h-2v-3.5H7.5V11H11V7.5h2V11h3.5v1.5H13z"/>
      </svg>
    )
  },
  {
    id: 'zbrush',
    name: 'Pixologic ZBrush',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 6H2v3h14.5L2 20v3h20v-3H7.5L22 9V6z"/>
      </svg>
    )
  },
  {
    id: 'substance',
    name: 'Adobe Substance',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 3h18v18H3V3zm7 11V8h4v2h-2v1h2v2h-4zm5-6h2v6h-2V8z"/>
      </svg>
    )
  }
];

export default function Capabilities() {
  return (
    <section id="capabilities" className={styles.capabilities}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>AAA Pipeline Metrics</h2>
          <div className={styles.badge}>Metrics</div>
        </div>

        <p className={styles.description}>
          We optimize digital assets to push visual boundaries without breaking performance. Our technical artists build robust models fully compliant with target frame rates and engine limitations.
        </p>

        {/* Stats Grid */}
        <div className={styles.grid}>
          {STATS.map((stat) => (
            <div key={stat.id} className={`${styles.card} glass`}>
              <div className={styles.iconWrapper}>
                {stat.icon}
              </div>
              <span className={styles.number}>{stat.number}</span>
              <h3 className={styles.cardTitle}>{stat.title}</h3>
              <p className={styles.cardDesc}>{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className={styles.toolsSection}>
          <h3 className={styles.toolsTitle}>Engine & Software Integration</h3>
          <p className={styles.toolsSubtext}>
            Our deliverables ship fully compatible with industry-standard render pipelines, custom shaders, and DCC tools.
          </p>

          <div className={styles.toolsGrid}>
            {TOOLS.map((tool) => (
              <div key={tool.id} className={styles.toolBadge} data-tool={tool.id}>
                {tool.icon}
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
