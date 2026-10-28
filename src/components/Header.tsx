"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`${styles.header} glass ${isOpen ? styles.menuOpen : ''}`}>
      <div className={styles.container}>
        <div className={styles.left}>
          {/* Hamburger Icon */}
          <button 
            className={`${styles.menuBtn} ${isOpen ? styles.open : ''}`} 
            onClick={toggleMenu}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>
          <nav className={styles.navLeft}>
            <Link href="/" className={styles.link}>Home</Link>
            <Link href="/portfolio" className={styles.link}>Portfolio</Link>
            <Link href="/services" className={styles.link}>Services</Link>
          </nav>
        </div>

        <div className={styles.center}>
          <Link href="/" aria-label="Home" onClick={closeMenu}>
            <Image 
              src="/Logo.svg" 
              alt="Defiant Art Logo" 
              width={120} 
              height={36} 
              className={styles.logo}
              priority
            />
          </Link>
        </div>

        <div className={styles.right}>
          <nav className={styles.navRight}>
            <Link href="/about" className={styles.link}>About us</Link>
            <Link href="/contact" className={styles.link}>Contact</Link>
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.mobileNav}>
          <Link href="/" className={styles.mobileLink} onClick={closeMenu}>Home</Link>
          <Link href="/portfolio" className={styles.mobileLink} onClick={closeMenu}>Portfolio</Link>
          <Link href="/services" className={styles.mobileLink} onClick={closeMenu}>Services</Link>
          <Link href="/about" className={styles.mobileLink} onClick={closeMenu}>About us</Link>
          <Link href="/contact" className={styles.mobileLink} onClick={closeMenu}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}


