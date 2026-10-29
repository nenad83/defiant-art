"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import styles from './ServicesPage.module.css';

interface ServiceImageSliderProps {
  images: string[];
  alt: string;
}

export default function ServiceImageSlider({ images, alt }: ServiceImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const currentIndexRef = useRef(0);
  const isVisibleRef = useRef(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Synchronize ref with current state
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  // Viewport intersection observer to pause auto-cycle when out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth blend-in transition
  const goToSlide = useCallback((toIndex: number) => {
    if (isTransitioningRef.current || images.length <= 1) return;
    isTransitioningRef.current = true;

    const from = currentIndexRef.current;
    setPrevIndex(from);
    setCurrentIndex(toIndex);

    // Keep the previous slide fully visible underneath for 0.85s while the new slide blends in over it
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    transitionTimeoutRef.current = setTimeout(() => {
      setPrevIndex(-1);
      isTransitioningRef.current = false;
    }, 850);
  }, [images.length]);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndexRef.current + 1) % images.length;
    goToSlide(nextIdx);
  }, [images.length, goToSlide]);

  const handlePrev = useCallback(() => {
    const prevIdx = (currentIndexRef.current - 1 + images.length) % images.length;
    goToSlide(prevIdx);
  }, [images.length, goToSlide]);

  // Auto-cycle timer (every 2.0s)
  const resetAutoCycle = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (images.length <= 1) return;

    timerRef.current = setInterval(() => {
      if (isTransitioningRef.current || !isVisibleRef.current) return;
      handleNext();
    }, 2000);
  }, [images.length, handleNext]);

  useEffect(() => {
    resetAutoCycle();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, [resetAutoCycle]);

  const onManualNav = (e: React.MouseEvent, direction: 'next' | 'prev') => {
    e.preventDefault();
    e.stopPropagation();
    if (direction === 'next') {
      handleNext();
    } else {
      handlePrev();
    }
    resetAutoCycle();
  };

  return (
    <div ref={containerRef} className={styles.sliderContainer}>
      {images.map((imgSrc, idx) => {
        const isActive = idx === currentIndex;
        const isPrevious = idx === prevIndex;

        let slideClass = styles.sliderSlide;
        if (isActive) {
          slideClass += ` ${styles.slideActive}`;
        } else if (isPrevious) {
          slideClass += ` ${styles.slidePrevious}`;
        }

        return (
          <div key={imgSrc} className={slideClass}>
            <Image
              src={imgSrc}
              alt={`${alt} slide ${idx + 1}`}
              fill
              sizes="(max-width: 860px) 100vw, 600px"
              className={styles.sliderImage}
              priority={idx === 0}
            />
          </div>
        );
      })}

      {/* Manual Navigation Arrows */}
      <button
        type="button"
        className={`${styles.sliderArrow} ${styles.sliderPrev}`}
        onClick={(e) => onManualNav(e, 'prev')}
        aria-label="Previous image"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          width="14"
          height="14"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <button
        type="button"
        className={`${styles.sliderArrow} ${styles.sliderNext}`}
        onClick={(e) => onManualNav(e, 'next')}
        aria-label="Next image"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          width="14"
          height="14"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
