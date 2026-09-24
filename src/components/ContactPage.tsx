"use client";

import Header from './Header';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <Header />

      {/* ===  Hero Banner  === */}
      <section className={styles.heroBanner}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Contact</h1>
          <div className={styles.heroWatermark}>Contact</div>
        </div>
      </section>

      {/* ===  Form Section  === */}
      <section className={styles.formSection}>
        <div className={styles.container}>
          <div className={styles.formLayout}>

            {/* -- Left: Info Panel -- */}
            <div className={styles.infoPanel}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Get In Touch</h2>
                <div className={styles.sectionBadge}>Contact</div>
              </div>

              <p className={styles.infoText}>
                Have a project in mind or want to learn more about our services?
                Fill out the form and we&apos;ll get back to you as soon as possible.
              </p>

              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <div className={styles.contactItemIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div className={styles.contactItemText}>
                    <span className={styles.contactItemLabel}>Email</span>
                    <span className={styles.contactItemValue}>hello@defiantart.com</span>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.contactItemIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className={styles.contactItemText}>
                    <span className={styles.contactItemLabel}>Location</span>
                    <span className={styles.contactItemValue}>Remote — Worldwide</span>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.contactItemIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className={styles.contactItemText}>
                    <span className={styles.contactItemLabel}>Response Time</span>
                    <span className={styles.contactItemValue}>Within 24 hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* -- Right: Form Card -- */}
            <div className={`${styles.formCard} glass`}>
              <form className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-first-name" className={styles.label}>First Name</label>
                    <input
                      type="text"
                      id="contact-first-name"
                      className={styles.input}
                      placeholder="John"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-last-name" className={styles.label}>Last Name</label>
                    <input
                      type="text"
                      id="contact-last-name"
                      className={styles.input}
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-email" className={styles.label}>Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    className={styles.input}
                    placeholder="john@example.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-subject" className={styles.label}>Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    className={styles.input}
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.label}>Your Message</label>
                  <textarea
                    id="contact-message"
                    className={styles.textarea}
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>

                <button type="button" className={styles.submitBtn}>
                  <span className={styles.submitBtnText}>Send Message</span>
                  <span className={styles.submitBtnIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
