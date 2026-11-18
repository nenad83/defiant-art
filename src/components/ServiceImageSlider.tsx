"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import styles from './ServicesPage.module.css';

interface ServiceImageSliderProps {
  images: string[];
  alt: string;
}

const isVideoUrl = (url?: string) => Boolean(url && /\.(webm|mp4|ogg|mov)$/i.test(url));

export default function ServiceImageSlider({ images, alt }: ServiceImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const isVisibleRef = useRef(true);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  // Cleanup pending transition timeout on unmount
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, []);

  // Smooth blend-in transition
  const goToSlide = useCallback((toIndex: number) => {
    if (isTransitioningRef.current || images.length <= 1) return;
    isTransitioningRef.current = true;

    setPrevIndex(currentIndex);
    setCurrentIndex(toIndex);

    // Keep the previous slide visible underneath for 0.85s while the new slide blends in over it
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    transitionTimeoutRef.current = setTimeout(() => {
      setPrevIndex(-1);
      isTransitioningRef.current = false;
    }, 850);
  }, [currentIndex, images.length]);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % images.length;
    goToSlide(nextIdx);
  }, [currentIndex, images.length, goToSlide]);

  const handlePrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    goToSlide(prevIdx);
  }, [currentIndex, images.length, goToSlide]);

  // Auto-cycle timer: 17s for video slides, 2s for images
  useEffect(() => {
    if (images.length <= 1) return;

    const currentMedia = images[currentIndex] || '';
    const delay = isVideoUrl(currentMedia) ? 17000 : 2000;

    const timer = setTimeout(() => {
      if (!isTransitioningRef.current && isVisibleRef.current) {
        const nextIdx = (currentIndex + 1) % images.length;
        goToSlide(nextIdx);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [currentIndex, images, goToSlide]);

  const onManualNav = (e: React.MouseEvent, direction: 'next' | 'prev') => {
    e.preventDefault();
    e.stopPropagation();
    if (direction === 'next') {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <div ref={containerRef} className={styles.sliderContainer}>
      {images.map((imgSrc, idx) => {
        const isActive = idx === currentIndex;
        const isPrevious = idx === prevIndex;
        const isVideo = isVideoUrl(imgSrc);

        let slideClass = styles.sliderSlide;
        if (isActive) {
          slideClass += ` ${styles.slideActive}`;
        } else if (isPrevious) {
          slideClass += ` ${styles.slidePrevious}`;
        }

        return (
          <div key={imgSrc} className={slideClass}>
            {isVideo ? (
              <video
                src={imgSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className={styles.sliderVideo}
              />
            ) : (
              <Image
                src={imgSrc}
                alt={`${alt} slide ${idx + 1}`}
                fill
                sizes="(max-width: 860px) 100vw, 600px"
                className={styles.sliderImage}
                priority={idx === 0}
              />
            )}
          </div>
        );
      })}

      {/* Manual Navigation Arrows (shown when there are multiple slides) */}
      {images.length > 1 && (
        <>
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
        </>
      )}
    </div>
  );
}
