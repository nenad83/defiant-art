"use client";

import { useState } from 'react';
import styles from './AssetComparison.module.css';

const COMPARISONS = [
  {
    id: 'porsche',
    title: 'Porsche',
    clay: '/pipeline/Porsche962CK_Plain_Wireframe.jpg',
    final: '/pipeline/Porsche962CK_Side.jpg',
  },
  {
    id: 'cockpit',
    title: 'Cockpit',
    clay: '/pipeline/cockpit_view_AO-2.jpg',
    final: '/pipeline/cockpit.jpg',
  },
  {
    id: 'nissan',
    title: 'Nissan',
    final: '/pipeline/original_design.jpg',
    clay: '/pipeline/custom_front.jpg',
  },
  {
    id: 'steering_wheel',
    title: 'Steering Wheel',
    final: '/pipeline/steering_wheel-closeup.jpg',
    clay: '/pipeline/steering_wheel-closeup_wireframe.jpg',
  }
];

interface CardProps {
  title: string;
  clay: string;
  final: string;
}

function ComparisonCard({ title, clay, final }: CardProps) {
  const [sliderValue, setSliderValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className={styles.card}>
      {/* Title Banner */}
      {/* <div className={styles.cardTitleBanner}>
        <span className={styles.cardTitle}>{title}</span>
      </div> */}

      <div className={styles.imageWrapper}>
        {/* Bottom Layer: Clay / Wireframe Render (Right side revealed) */}
        <img
          src={clay}
          alt={`${title} Clay Render`}
          className={styles.img}
          style={{ zIndex: 1 }}
        />

        {/* Top Layer: Final Textured Render (Left side revealed via clip-path) */}
        <img
          src={final}
          alt={`${title} Textured Render`}
          className={styles.img}
          style={{
            zIndex: 2,
            clipPath: `inset(0 ${100 - sliderValue}% 0 0)`,
            WebkitClipPath: `inset(0 ${100 - sliderValue}% 0 0)`,
          }}
        />

        {/* Vertical Split Line & Drag Handle */}
        <div
          className={`${styles.dividerLine} ${isDragging ? styles.dividerActive : ''}`}
          style={{ left: `${sliderValue}%` }}
        >
          <div className={styles.dividerHandle}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        </div>

        {/* Transparent Drag Overlay across Image */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderValue}
          onChange={(e) => setSliderValue(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className={styles.imageOverlaySlider}
          aria-label={`Split reveal slider for ${title}`}
        />

        {/* Floating Side Labels */}
        {/* <div className={styles.labelOverlay}>
          <span
            className={`${styles.label} ${styles.finalLabel}`}
            style={{ opacity: sliderValue > 10 ? 1 : 0 }}
          >
            Final Render
          </span>
          <span
            className={`${styles.label} ${styles.clayLabel}`}
            style={{ opacity: sliderValue < 90 ? 1 : 0 }}
          >
            Clay Mesh
          </span>
        </div> */}
      </div>

      {/* Controls Container within Card */}
      <div className={styles.cardControls}>
        {/* Range Slider Control */}
        {/* <div className={styles.sliderWrapper}>
          <div
            className={styles.sliderTrackHighlight}
            style={{ width: `${sliderValue}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className={styles.rangeInput}
            aria-label={`Comparison Slider for ${title}`}
          />
        </div> */}

        {/* Slider Labels under Track */}
        <div className={styles.sliderLabels}>
          <span className={`${styles.sliderLabelText} ${sliderValue >= 50 ? styles.activeLabelText : ''}`}>
            Final Render ({sliderValue}%)
          </span>
          <span className={`${styles.sliderLabelText} ${sliderValue <= 50 ? styles.activeLabelText : ''}`}>
            Custom ({100 - sliderValue}%)
          </span>
        </div>

        {/* Snap Preset Buttons */}
        {/* <div className={styles.buttonGroup}>
          <button
            onClick={() => setSliderValue(100)}
            className={`${styles.snapButton} ${sliderValue === 100 ? styles.activeButton : ''}`}
          >
            Full Final
          </button>
          <button
            onClick={() => setSliderValue(50)}
            className={`${styles.snapButton} ${sliderValue === 50 ? styles.activeButton : ''}`}
          >
            Center
          </button>
          <button
            onClick={() => setSliderValue(0)}
            className={`${styles.snapButton} ${sliderValue === 0 ? styles.activeButton : ''}`}
          >
            Custom
          </button>
        </div> */}
      </div>
    </div>
  );
}

export default function AssetComparison() {
  return (
    <section id="pipeline" className={styles.comparison}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Production Pipeline</h2>
          <div className={styles.badge}>Pipeline</div>
        </div>

        <div className={styles.content}>
          <p className={styles.description}>
            Drag the line splitters across each asset to reveal the raw 3D wireframe and clay mesh alongside the final, high-fidelity textured render side-by-side.
          </p>

          <div className={styles.grid}>
            {COMPARISONS.map((asset) => (
              <ComparisonCard
                key={asset.id}
                title={asset.title}
                clay={asset.clay}
                final={asset.final}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

