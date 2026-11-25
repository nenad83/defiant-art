"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import styles from './Hero.module.css';
import HoneycombCanvas from './HoneycombCanvas';

interface Slide {
  bg: string;
  wireframe?: string; // Path to wireframe image (revealed through honeycomb cells when provided)
  title: string;
  subtitle: string;
  tagline?: string;
}

const SLIDES: Slide[] = [
  {
    bg: '/carousel/Frontal_Ferrari.jpg',
    wireframe: '/carousel/Frontal_Ferrari_clay.jpg',
    title: 'Defiant Art',
    subtitle: 'Defiant Art - Where art defies limits.',
    // tagline: 'Premium Outsourcing Studio',
  },
  {
    bg: '/carousel/ferrari_ontop.jpg',
    wireframe: '/carousel/ferrarireveal.jpg',
    title: 'Product, Hard Surface & Industrial Design',
    subtitle: 'Product visuals that communicate detail, function and identity',
    // tagline: 'AAA Production Ready Assets',
  },
  {
    bg: '/carousel/Porsche962C_Takefuji_VRAY_Frontal_Color.png',
    wireframe: '/carousel/Porsche962C_Takefuji_VRAY_Frontal_Wireframe.png',
    title: 'Automotive Design & Visualizations',
    subtitle: 'From original concepts to faithful digital replicas',
    // tagline: 'Next-Gen Engine Integration',
  },
  {
    bg: '/carousel/Environment_Color.jpg',
    wireframe: '/carousel/Environment_Clay.jpg',
    title: 'Games, Worlds, Characters & Assets',
    subtitle: 'Game concepts, production assets and the groundwork for a convincing pitch',
    // tagline: 'Next-Gen Engine Integration',
  },
  {
    bg: '/carousel/architectural_color.jpg',
    wireframe: '/carousel/architectural_wireframe.jpg',
    title: 'Architecture & Digital Environments',
    subtitle: 'From blueprint to visualization to manufactured reality',
    // tagline: 'Next-Gen Engine Integration',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  // Preload all reveal/wireframe images so they appear with zero latency
  useEffect(() => {
    SLIDES.forEach((slide) => {
      if (slide.wireframe) {
        const img = new Image();
        img.src = slide.wireframe;
      }
    });
  }, []);

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
    autoplayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
  }, []);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    startAutoplay();
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    startAutoplay();
  };

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
    startAutoplay();
  };

  return (
    <section className={styles.hero}>
      <HoneycombCanvas
        zIndex={3}
        radius={52}
        hoverRadius={240}
        fadeOutSpeed={0.068}
        fadeInSpeed={0.24}
        gridColor="rgba(255, 255, 255, 0.05)"
        maskColor="11, 17, 32"
        maskOpacity={1.0}
        revealImage={SLIDES[currentSlide]?.wireframe}
      />
      {/* Background Image Container */}
      <div className={styles.bgContainer}>
        {SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`${styles.bgImage} ${index === currentSlide ? styles.activeBg : ''}`}
            style={{ backgroundImage: `url(${slide.bg})` }}
          />
        ))}
        <div className={styles.overlay}></div>
      </div>

      <div className={styles.content}>
        <div className={styles.sliderContainer}>
          {SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`${styles.mainBox} ${index === currentSlide ? styles.activeBox : styles.inactiveBox}`}
            >
              <h1 className={styles.title}>{slide.title}</h1>
              <p className={styles.subtitle}>{slide.subtitle}</p>
              {slide.tagline && <p className={styles.tagline}>{slide.tagline}</p>}

              <a href="#about" className={styles.cta}>
                See our work
                <span className={styles.icon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Manual Arrow Controls */}
      <button className={`${styles.arrow} ${styles.prevArrow}`} onClick={handlePrev} aria-label="Previous Slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <button className={`${styles.arrow} ${styles.nextArrow}`} onClick={handleNext} aria-label="Next Slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      {/* Navigation Dot Indicators */}
      <div className={styles.dots}>
        {SLIDES.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
            onClick={() => handleDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <a href="#about" className={styles.scrollDown}>
        <span>SCROLL</span>
        <div className={styles.scrollLine}></div>
      </a>
    </section>
  );
}

