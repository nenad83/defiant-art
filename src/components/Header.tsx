"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES_DATA } from '@/data/servicesData';
import styles from './Header.module.css';

const SERVICE_ITEMS = SERVICES_DATA;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  const handleAnchorClick = (e: React.MouseEvent, id: string) => {
    closeMenu();
    if (typeof window !== 'undefined' && (window.location.pathname === '/services' || window.location.pathname === '/services/')) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `/services#${id}`);
      }
    }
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

            {/* Services Dropdown */}
            <div
              className={`${styles.dropdownWrapper} ${dropdownOpen ? styles.dropdownOpen : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/services"
                className={styles.dropdownTrigger}
                onClick={() => setDropdownOpen(false)}
              >
                <span>Services</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.dropdownChevron}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </Link>

              <div className={styles.dropdownMenu}>
                {SERVICE_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    href={`/services#${item.id}`}
                    className={styles.dropdownItem}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                  >
                    <span className={styles.dropdownItemText}>{item.fullTitle}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.dropdownItemArrow}
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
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

          {/* Mobile Services & Sublinks */}
          <div className={styles.mobileServicesBlock}>
            <div className={styles.mobileServicesHeader}>
              <Link href="/services" className={styles.mobileLink} onClick={closeMenu}>
                Services
              </Link>
              <button
                type="button"
                className={styles.mobileChevronBtn}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-label="Toggle services submenu"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="18"
                  height="18"
                  style={{
                    transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>

            {mobileServicesOpen && (
              <div className={styles.mobileSubLinks}>
                {SERVICE_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    href={`/services#${item.id}`}
                    className={styles.mobileSubLink}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                  >
                    {item.fullTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" className={styles.mobileLink} onClick={closeMenu}>About us</Link>
          <Link href="/contact" className={styles.mobileLink} onClick={closeMenu}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
