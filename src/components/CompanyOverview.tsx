import styles from './CompanyOverview.module.css';

export default function CompanyOverview() {
  return (
    <section className={styles.overviewSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: What We Do */}
          <div className={`${styles.card} glass`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div className={styles.headerText}>
                <span className={styles.tagline}>Capabilities & Scope</span>
                <h2 className={styles.title}>What We Do</h2>
              </div>
            </div>

            <div className={styles.bodyContent}>
              <p className={styles.leadParagraph}>
                From individual assets to complete digital environments, Defiant Art provides end-to-end 3D and real-time production.
              </p>
              <p>
                Our services cover Industrial & Hard Surface Design, including vehicles, products, mechanical assets, and detailed digital replicas; World Building & Interactive Entertainment, including environments, game-ready assets, and real-time experiences; and Digital Solutions & Environments, including digital twins, interactive visualization, and other technology-driven applications.
              </p>
              <p>
                Projects can be delivered as individual production assets or developed through the complete pipeline, from reference and modelling through materials, rendering, optimization, and real-time implementation.
              </p>
            </div>
          </div>

          {/* Right Column: The Team */}
          <div className={`${styles.card} glass`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className={styles.headerText}>
                <span className={styles.tagline}>Craftsmanship & Network</span>
                <h2 className={styles.title}>The Team</h2>
              </div>
            </div>

            <div className={styles.bodyContent}>
              <p className={styles.leadParagraph}>
                Defiant Art is built around a core of experienced 3D expertise, supported by a network of specialized artists and technical professionals.
              </p>
              <p>
                Assembling the right expertise around each project, this allows us to bring together specialists in areas such as hard surface modelling, environments, materials, visualization, and real-time development when the scope demands it.
              </p>
              <p>
                Every project is guided by the same standards of craftsmanship, technical precision, and attention to detail, with the combined experience of the team contributing to the final result.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
