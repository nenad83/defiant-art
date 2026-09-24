import styles from './About.module.css';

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
            <div className={`${styles.card} glass`}>
              <h3>Industrial & Hard Surface Design</h3>
              <p>Vehicles, vehicle development, hard surface works, and product design.</p>
            </div>
            <div className={`${styles.card} glass`}>
              <h3>World-Building & Interactive Entertainment</h3>
              <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
            </div>
            <div className={`${styles.card} glass`}>
              <h3>Digital Solutions & Environments</h3>
              <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
