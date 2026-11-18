"use client";

import React, { useEffect, useRef } from 'react';

interface HoneycombCanvasProps {
  className?: string;
  activeColor?: string; // rgb values, e.g., '6, 182, 212' for cyan
  gridColor?: string; // rgba grid line color
  hoverRadius?: number; // hover interaction radius
  radius?: number; // hexagon size radius
  zIndex?: number; // z-index positioning
  excludeHeader?: boolean; // prevent honeycomb effect from appearing behind/in the header
  headerOffset?: number; // optional manual override for header bottom position
  maskColor?: string; // rgb values for background color to reveal (default '11, 17, 32' for #0b1120)
  maskOpacity?: number; // opacity of the background mask (default 1.0 for solid cut-through)
  borderOpacity?: number; // multiplier for neon border outline and glow opacity (default 1.0)
  revealOpacity?: number; // multiplier for wireframe/reveal image opacity (default 1.0)
  opacity?: number; // overall canvas opacity (default 1.0)
  revealImage?: string; // optional wireframe/secondary image to reveal inside the hexes
  fadeOutSpeed?: number; // speed of fade-out trail decay
  fadeInSpeed?: number; // speed of fade-in reaction
}

// Helper to compute object-fit: cover positioning on canvas
function getCoverDimensions(
  imgWidth: number,
  imgHeight: number,
  containerWidth: number,
  containerHeight: number
) {
  const imgRatio = imgWidth / imgHeight;
  const containerRatio = containerWidth / containerHeight;
  let renderWidth = 0;
  let renderHeight = 0;
  let offsetX = 0;
  let offsetY = 0;

  if (containerRatio > imgRatio) {
    renderWidth = containerWidth;
    renderHeight = containerWidth / imgRatio;
    offsetX = 0;
    offsetY = (containerHeight - renderHeight) / 2;
  } else {
    renderHeight = containerHeight;
    renderWidth = containerHeight * imgRatio;
    offsetX = (containerWidth - renderWidth) / 2;
    offsetY = 0;
  }

  return { renderWidth, renderHeight, offsetX, offsetY };
}

export default function HoneycombCanvas({
  className,
  activeColor = '6, 182, 212',
  gridColor = 'rgba(255, 255, 255, 0.02)',
  hoverRadius = 75,
  radius = 8,
  zIndex = 0,
  excludeHeader = true,
  headerOffset,
  maskColor = '11, 17, 32',
  maskOpacity = 1.0,
  borderOpacity = 1.0,
  revealOpacity = 1.0,
  opacity = 1.0,
  revealImage,
  fadeOutSpeed = 0.068,
  fadeInSpeed = 0.24,
}: HoneycombCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealImgRef = useRef<HTMLImageElement | null>(null);

  // Preload wireframe/reveal image when provided
  useEffect(() => {
    if (!revealImage) {
      revealImgRef.current = null;
      return;
    }
    const img = new Image();
    img.src = revealImage;
    if (img.complete && img.naturalWidth > 0) {
      revealImgRef.current = img;
    } else {
      img.onload = () => {
        revealImgRef.current = img;
      };
      img.onerror = () => {
        revealImgRef.current = null;
      };
    }
  }, [revealImage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Header bottom boundary relative to parent element
    let headerBottom = 0;

    const updateHeaderBottom = () => {
      if (!excludeHeader) {
        headerBottom = 0;
        return;
      }
      if (typeof headerOffset === 'number') {
        headerBottom = headerOffset;
        return;
      }
      const header = document.querySelector('header');
      if (header && parent) {
        const hRect = header.getBoundingClientRect();
        const pRect = parent.getBoundingClientRect();
        headerBottom = Math.max(0, hRect.bottom - pRect.top);
      } else {
        headerBottom = 0;
      }
    };

    // Mouse coordinates relative to parent element
    let mouseX: number | null = null;
    let mouseY: number | null = null;
    let isHovering = false;

    // Track grid opacities dynamically to create a smooth fade-out trail
    const cellOpacities = new Map<string, number>();

    // Sparkle system: randomise which edge hexes are visible
    const cellSparkle = new Map<string, number>();       // current interpolated value 0-1
    const cellSparkleTarget = new Map<string, number>(); // next random target 0-1
    let lastSparkleRefresh = 0;
    const SPARKLE_REFRESH_MS = 300; // regenerate random targets every 300ms
    const EDGE_ZONE = 0.55;         // opacity below this is considered "edge"
    const SPARKLE_HIDE_CUTOFF = 0.42; // sparkle values below this → hex hidden

    // Honeycomb grid calculations
    const hexWidth = radius * Math.sqrt(3);
    const colSpacing = hexWidth;
    const rowSpacing = radius * 1.5;

    // Handle high DPI screens for sharp rendering
    const handleResize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset scale to avoid cumulative multiplication
      ctx.scale(dpr, dpr);
      updateHeaderBottom();
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(parent);
    handleResize();

    // Scroll listener to update header bottom offset relative to hero
    const onScroll = () => {
      updateHeaderBottom();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateHeaderBottom);

    // Mouse listeners on parent element
    const onMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // If mouse is inside header area, disable active hover triggering
      if (excludeHeader && mouseY < headerBottom) {
        isHovering = false;
      } else {
        isHovering = true;
      }
    };

    const onMouseEnter = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const currentY = e.clientY - rect.top;
      if (!excludeHeader || currentY >= headerBottom) {
        isHovering = true;
      }
    };

    const onMouseLeave = () => {
      isHovering = false;
      mouseX = null;
      mouseY = null;
    };

    parent.addEventListener('mousemove', onMouseMove);
    parent.addEventListener('mouseenter', onMouseEnter);
    parent.addEventListener('mouseleave', onMouseLeave);

    // Draw path for a single hexagon (rotated by 30 deg for pointy-topped perfect tiling)
    const drawHexagon = (context: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
      context.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 + Math.PI / 6;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.closePath();
    };

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Lazily resolve header bottom if not yet available
      if (excludeHeader && headerBottom === 0) {
        updateHeaderBottom();
      }

      ctx.save();
      // Clip rendering to strictly below the header bottom edge
      if (excludeHeader && headerBottom > 0) {
        ctx.beginPath();
        ctx.rect(0, headerBottom, width, Math.max(0, height - headerBottom));
        ctx.clip();
      }

      // Periodically regenerate sparkle targets for edge randomisation
      const now = performance.now();
      if (now - lastSparkleRefresh > SPARKLE_REFRESH_MS) {
        for (const key of cellSparkle.keys()) {
          cellSparkleTarget.set(key, Math.random());
        }
        lastSparkleRefresh = now;
      }

      // Determine rows/cols to cover canvas bounds plus outer padding
      const cols = Math.ceil(width / colSpacing) + 2;
      const rows = Math.ceil(height / rowSpacing) + 2;

      // Start row calculation: skip rows entirely above the header bottom line
      const startRow = excludeHeader && headerBottom > 0
        ? Math.max(-1, Math.floor((headerBottom - radius) / rowSpacing))
        : -1;

      // Check if reveal image is ready and precalculate its cover dimensions once per frame
      const revealImg = revealImgRef.current;
      const hasRevealImg = Boolean(revealImg && revealImg.complete && revealImg.naturalWidth > 0);
      const coverDims = hasRevealImg && revealImg
        ? getCoverDimensions(revealImg.naturalWidth, revealImg.naturalHeight, width, height)
        : null;

      for (let rRow = startRow; rRow < rows; rRow++) {
        for (let cCol = -1; cCol < cols; cCol++) {
          // Center coordinate for the hexagon
          const cx = cCol * colSpacing + (rRow % 2 === 0 ? 0 : colSpacing / 2);
          const cy = rRow * rowSpacing;

          // Skip hexagons entirely inside the header area
          if (excludeHeader && cy + radius < headerBottom) {
            continue;
          }

          const key = `${cCol},${rRow}`;

          let targetOpacity = 0;
          let dist = Infinity;
          const innerNoFlickerRadius = radius * 1.85;

          if (isHovering && mouseX !== null && mouseY !== null && (!excludeHeader || mouseY >= headerBottom)) {
            const dx = cx - mouseX;
            const dy = cy - mouseY;
            dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < hoverRadius) {
              if (dist <= innerNoFlickerRadius) {
                targetOpacity = 1;
              } else {
                targetOpacity = 1 - (dist - innerNoFlickerRadius) / (hoverRadius - innerNoFlickerRadius);
              }
            }
          }

          // --- Edge sparkle randomisation ---
          // Protect hexes within 1-hex radius of the mouse from flickering
          const isInnerNoFlickerZone = dist <= innerNoFlickerRadius;

          if (!isInnerNoFlickerZone && targetOpacity > 0 && targetOpacity < EDGE_ZONE) {
            // Lazily initialise sparkle for this cell
            if (!cellSparkleTarget.has(key)) {
              const seed = Math.random();
              cellSparkle.set(key, seed);
              cellSparkleTarget.set(key, seed);
            }

            // Smoothly interpolate toward the target
            let sparkle = cellSparkle.get(key) || 0;
            const target = cellSparkleTarget.get(key) || 0;
            sparkle += (target - sparkle) * 0.07;
            cellSparkle.set(key, sparkle);

            // Hide this edge hex if its sparkle value is below cutoff
            if (sparkle < SPARKLE_HIDE_CUTOFF) {
              targetOpacity = 0;
            }
          } else {
            // Clean up sparkle state for cells in the stable inner zone or no longer in range
            cellSparkle.delete(key);
            cellSparkleTarget.delete(key);
          }

          let currentOpacity = cellOpacities.get(key) || 0;
          if (targetOpacity > currentOpacity) {
            // Fade-in speed (faster reaction)
            currentOpacity += (targetOpacity - currentOpacity) * fadeInSpeed;
          } else {
            // Fade-out speed (faster dissipation of older hexes)
            currentOpacity += (targetOpacity - currentOpacity) * fadeOutSpeed;
          }

          if (currentOpacity < 0.003) {
            currentOpacity = 0;
            cellOpacities.delete(key);
          } else {
            cellOpacities.set(key, currentOpacity);
          }

          const drawRadius = radius * 0.93; // 93% radius to create a sleek border gap between tiles

          // Draw active hexagon
          if (currentOpacity > 0) {
            ctx.save();

            // 1. Draw glowing neon border outline first (with outer neon glow)
            const bAlpha = currentOpacity * 0.9 * borderOpacity;
            ctx.shadowColor = `rgba(${activeColor}, ${currentOpacity * 0.95 * borderOpacity})`;
            ctx.shadowBlur = 10 * currentOpacity * borderOpacity;
            ctx.strokeStyle = `rgba(${activeColor}, ${bAlpha})`;
            ctx.lineWidth = 1.5;
            drawHexagon(ctx, cx, cy, drawRadius);
            ctx.stroke();

            // 2. Fill the interior with page background color (#0b1120) if maskOpacity > 0
            const solidOpacity = Math.min(1, currentOpacity * 1.25) * maskOpacity;
            if (solidOpacity > 0) {
              ctx.shadowBlur = 0;
              ctx.fillStyle = `rgba(${maskColor}, ${solidOpacity})`;
              drawHexagon(ctx, cx, cy, drawRadius - 0.75);
              ctx.fill();
            }

            // 3. If a wireframe/reveal image is loaded, render it inside the hexagon
            if (revealImg && coverDims && revealOpacity > 0) {
              ctx.save();
              drawHexagon(ctx, cx, cy, drawRadius - 0.75);
              ctx.clip();

              const revealAlpha = Math.min(1, currentOpacity * 1.25) * revealOpacity;
              ctx.globalAlpha = revealAlpha;
              ctx.drawImage(
                revealImg,
                coverDims.offsetX,
                coverDims.offsetY,
                coverDims.renderWidth,
                coverDims.renderHeight
              );
              ctx.restore();
            }

            ctx.restore();
          }
        }
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(draw);
    };

    const runLoop = () => {
      draw();
    };

    runLoop();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateHeaderBottom);
      parent.removeEventListener('mousemove', onMouseMove);
      parent.removeEventListener('mouseenter', onMouseEnter);
      parent.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeColor, gridColor, hoverRadius, radius, excludeHeader, headerOffset, maskColor, maskOpacity, borderOpacity, revealOpacity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: zIndex,
        opacity: opacity,
      }}
    />
  );
}
