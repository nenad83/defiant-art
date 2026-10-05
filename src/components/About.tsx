import Link from 'next/link';
import Image from 'next/image';
import styles from './About.module.css';

interface ServiceItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  image: string;
  accentColor: string;
  accentGlow: string;
  href: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'vehicles',
    titleLine1: 'AUTOMOTIVE DESIGN &',
    titleLine2: 'VISUALIZATIONS',
    image: '/about/01_automotive_02.jpg',
    accentColor: '#00d2ff',
    accentGlow: 'rgba(0, 210, 255, 0.35)',
    href: '/portfolio?category=automotive-design-visualizations',
  },
  {
    id: 'games',
    titleLine1: 'GAMES, WORLDS,',
    titleLine2: 'CHARACTERS & ASSETS',
    image: '/about/02_game_characters_01.jpg',
    accentColor: '#a855f7',
    accentGlow: 'rgba(168, 85, 247, 0.35)',
    href: '/portfolio?category=games-worlds',
  },
  {
    id: 'product',
    titleLine1: 'PRODUCT, HARD SURFACE &',
    titleLine2: 'INDUSTRIAL DESIGN',
    image: '/about/03_product_design_industrial_01.jpg',
    accentColor: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    href: '/portfolio?category=product-industrial',
  },
  {
    id: 'architecture',
    titleLine1: 'ARCHITECTURE &',
    titleLine2: 'DIGITAL ENVIRONMENTS',
    image: '/about/04_arch_viz_04.jpg',
    accentColor: '#fb923c',
    accentGlow: 'rgba(251, 146, 60, 0.35)',
    href: '/portfolio?category=architecture-environments',
  },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>About Defiant Art</h2>
          <div className={styles.badge}>About</div>
        </div>

        <div className={styles.content}>
          <p className={styles.description}>
            Defiant Art is a multidisciplinary digital studio and development agency specializing
            in advanced vehicle design, intricate hard surface works, and immersive real-time environments,
            leveraging cutting-edge game engines and modern web development. Driven by a passion for uncompromising
            aesthetic quality and life-like detail, our team has been assembled with the utmost care for its exceptional
            mastery across art and engineering. Our relentless attention to detail and technical precision enable us
            to defy conventional limits and deliver world-class standards across every digital medium.
          </p>

          <div className={styles.grid}>
            {SERVICES.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={styles.card}
                style={{
                  '--card-accent': item.accentColor,
                  '--card-glow': item.accentGlow,
                } as React.CSSProperties}
              >
                {/* Background Image & Vignette Overlay */}
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.image}
                    alt={`${item.titleLine1} ${item.titleLine2}`}
                    fill
                    sizes="(max-width: 860px) 100vw, 600px"
                    className={styles.cardImage}
                  />
                  <div className={styles.cardOverlay} />
                </div>

                {/* Card Content Foreground */}
                <div className={styles.cardContent}>
                  <div className={styles.bottomBar}>
                    <div className={styles.titleWrapper}>
                      <span className={styles.titleLine1}>{item.titleLine1}</span>
                      <span
                        className={styles.titleLine2}
                        style={{ color: item.accentColor }}
                      >
                        {item.titleLine2}
                      </span>
                    </div>

                    <div className={styles.arrowCircle}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.arrowIcon}
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
