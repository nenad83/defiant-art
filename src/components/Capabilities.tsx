"use client";

import styles from './Capabilities.module.css';

const STATS = [
  {
    id: 'projects',
    number: '220',
    title: 'Projects Shipped',
    desc: 'A track record of turning briefs into finished, client-ready works.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  },
  {
    id: 'shipped-titles',
    number: '4',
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
    id: 'reviews',
    number: '91',
    title: 'Verified Client Reviews',
    desc: 'Backed by a 100% job success score and Top Rated Plus status on Upwork.',
    icon: (
      <svg viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true">
        <path d="M484-120q-17 0-28.5-11.5T444-160q0-7 3-14.5t9-13.5l171-171q6-6 6-14.5t-6-14.5q-6-6-14.5-5.5T598-387L428-217q-6 6-13 9t-15 3q-17 0-28.5-11.5T360-245q0-10 3-16.5t8-11.5l171-171q6-6 6-14t-6-14q-6-6-14-6t-14 6L343-302q-6 6-13 9t-16 3q-16 0-28-12t-12-28q0-8 3-15t9-13l170-170q6-6 6-14.5t-6-14.5q-6-6-14-6t-14 6L258-386q-5 5-12 8t-17 3q-17 0-28.5-11.5T189-415q0-8 3-15t9-13l196-196q11-11 27.5-10t27.5 12l122 122q11 11 26 17.5t30 6.5q32 0 56-22.5t24-57.5q0-14-5-29t-18-28L550-765q-11-11-14.5-24t3.5-25q9-15 23-22t31-7q21 0 43 10t40 28l169 170q18 18 26.5 40t8.5 51q0 20-9 40.5T845-466L512-132q-8 8-14 10t-14 2ZM116-475q-19-14-28.5-33.5T78-550q0-23 9.5-45t27.5-40l169-170q17-17 37.5-26t43.5-9q25 0 48.5 9t40.5 26l205 205q5 5 8.5 12.5T671-572q0 17-11.5 28.5T631-532q-8 0-15.5-3.5T603-544L480-666q-23-23-56.5-23T367-666L179-478q-13 13-30.5 13.5T116-475Z"/>
      </svg>
    )
  },
  {
    id: 'countries',
    number: '36',
    title: 'Countries Served',
    desc: 'Trusted by clients worldwide across games, visualization, product, immersive 3D, and language barriers.',
    icon: (
      <svg viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true">
        <path d="M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-155.5t86-127Q252-817 325-848.5T480-880q83 0 155.5 31.5t127 86q54.5 54.5 86 127T880-480q0 82-31.5 155t-86 127.5q-54.5 54.5-127 86T480-80Zm0-82q26-36 45-75t31-83H404q12 44 31 83t45 75Zm-104-16q-18-33-31.5-68.5T322-320H204q29 50 72.5 87t99.5 55Zm208 0q56-18 99.5-55t72.5-87H638q-9 38-22.5 73.5T584-178ZM170-400h136q-3-20-4.5-39.5T300-480q0-21 1.5-40.5T306-560H170q-5 20-7.5 39.5T160-480q0 21 2.5 40.5T170-400Zm216 0h188q3-20 4.5-39.5T580-480q0-21-1.5-40.5T574-560H386q-3 20-4.5 39.5T380-480q0 21 1.5 40.5T386-400Zm268 0h136q5-20 7.5-39.5T800-480q0-21-2.5-40.5T790-560H654q3 20 4.5 39.5T660-480q0 21-1.5 40.5T654-400Zm-16-240h118q-29-50-72.5-87T584-782q18 33 31.5 68.5T638-640Zm-234 0h152q-12-44-31-83t-45-75q-26 36-45 75t-31 83Zm-200 0h118q9-38 22.5-73.5T376-782q-56 18-99.5 55T204-640Z"/>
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
          Our team creates 3D work that performs in AR/VR/game and VFX production.
          <br /><br />
          Game-ready assets, product visualizations, architectural environments, and immersive worlds—built with the detail, structure, and technical discipline as required to ship.
        </p>

        {/* Stats Grid */}
        <div className={styles.grid}>
          {STATS.map((stat) => (
            <div key={stat.id} className={`${styles.card} glass`}>
              <div className={styles.cardTop}>
                <span className={styles.number}>{stat.number}</span>
                <div className={styles.iconWrapper}>
                  {stat.icon}
                </div>
              </div>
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
