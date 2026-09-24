"use client";

import React, { useEffect, useRef } from 'react';

interface HoneycombCanvasProps {
  className?: string;
  activeColor?: string; // rgb values, e.g., '6, 182, 212' for cyan
  gridColor?: string; // rgba grid line color
  hoverRadius?: number; // hover interaction radius
  radius?: number; // hexagon size radius
  zIndex?: number; // z-index positioning
}

export default function HoneycombCanvas({
  className,
  activeColor = '6, 182, 212',
  gridColor = 'rgba(255, 255, 255, 0.02)',
  hoverRadius = 75,
  radius = 8,
  zIndex = 0,
}: HoneycombCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
      console.log(`[HoneycombCanvas] Resized to: ${width}x${height} at dpr ${dpr}`);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(parent);
    handleResize();

    // Mouse listeners on parent element
    const onMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const onMouseEnter = () => {
      isHovering = true;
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

      for (let rRow = -1; rRow < rows; rRow++) {
        for (let cCol = -1; cCol < cols; cCol++) {
          // Center coordinate for the hexagon
          const cx = cCol * colSpacing + (rRow % 2 === 0 ? 0 : colSpacing / 2);
          const cy = rRow * rowSpacing;

          const key = `${cCol},${rRow}`;

          let targetOpacity = 0;
          if (isHovering && mouseX !== null && mouseY !== null) {
            const dx = cx - mouseX;
            const dy = cy - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < hoverRadius) {
              targetOpacity = 1 - dist / hoverRadius;
            }
          }

          // --- Edge sparkle randomisation ---
          if (targetOpacity > 0 && targetOpacity < EDGE_ZONE) {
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
          } else if (targetOpacity === 0) {
            // Clean up sparkle state for cells no longer in range
            cellSparkle.delete(key);
            cellSparkleTarget.delete(key);
          }

          let currentOpacity = cellOpacities.get(key) || 0;
          if (targetOpacity > currentOpacity) {
            // Fade-in speed (faster reaction)
            currentOpacity += (targetOpacity - currentOpacity) * 0.18;
          } else {
            // Fade-out speed (slower fade-out for trail effect)
            currentOpacity += (targetOpacity - currentOpacity) * 0.04;
          }

          if (currentOpacity < 0.002) {
            currentOpacity = 0;
            cellOpacities.delete(key);
          } else {
            cellOpacities.set(key, currentOpacity);
          }

          const drawRadius = radius * 0.93; // 93% radius to create a sleek border gap between tiles

          // 2. Draw active glowing overlay
          if (currentOpacity > 0) {
            ctx.save();
            
            // Shadows for neon glow effect
            ctx.shadowColor = `rgba(${activeColor}, ${currentOpacity * 0.95})`;
            ctx.shadowBlur = 12 * currentOpacity;

            // Fill glow inside hexagon
            ctx.fillStyle = `rgba(${activeColor}, ${currentOpacity * 0.22})`;
            drawHexagon(ctx, cx, cy, drawRadius);
            ctx.fill();

            // Glow outline
            ctx.strokeStyle = `rgba(${activeColor}, ${currentOpacity * 0.85})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();

            ctx.restore();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    const runLoop = () => {
      draw();
    };

    runLoop();

    return () => {
      resizeObserver.disconnect();
      parent.removeEventListener('mousemove', onMouseMove);
      parent.removeEventListener('mouseenter', onMouseEnter);
      parent.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeColor, gridColor, hoverRadius, radius]);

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
      }}
    />
  );
}
