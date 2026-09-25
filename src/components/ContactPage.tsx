"use client";

import { useState } from 'react';
import Header from './Header';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    // Retrieve Web3Forms Access Key from env variable or fallback
    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      '92bafbf2-3ade-4184-a07d-f232727c69ef';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          subject: formData.subject || 'New Contact Form Submission from Defiant Art',
          message: formData.message,
          from_name: 'Defiant Art Website',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        // If key is not configured yet, present clear guidance or fallback
        if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
          setStatus({
            type: 'error',
            message:
              'Web3Forms Access Key is needed to receive emails. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your .env.local file.',
          });
        } else {
          setStatus({
            type: 'error',
            message: result.message || 'Something went wrong. Please try again later.',
          });
        }
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please check your internet connection.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-first-name" className={styles.label}>First Name</label>
                    <input
                      type="text"
                      id="contact-first-name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="John"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-last-name" className={styles.label}>Last Name</label>
                    <input
                      type="text"
                      id="contact-last-name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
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
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="john@example.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-subject" className={styles.label}>Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.label}>Your Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className={styles.textarea}
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>

                {status.type && (
                  <div
                    className={`${styles.statusMessage} ${
                      status.type === 'success'
                        ? styles.statusSuccess
                        : styles.statusError
                    }`}
                  >
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitBtn}
                >
                  <span className={styles.submitBtnText}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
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
