import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';

/**
 * Procedural Near-Black 3D Sphere with embossed brand pattern (hero-brand-pattern),
 * slender elliptical orbital lines, and luminous warm-orange emissive disc offset right (hero-orbit-glow).
 * Suspends animation when offscreen via IntersectionObserver and falls back cleanly on reduced motion.
 */
export default function HeroSphere3D({ scrollProgress }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);

  // Normalized scroll-bound depth transforms (reversible on scroll-up)
  const sphereScale = useTransform(scrollProgress, [0, 1], [1, 0.86]);
  const sphereY = useTransform(scrollProgress, [0, 1], [0, 48]);
  const orbitRotate = useTransform(scrollProgress, [0, 1], [-12, 18]);
  const glowX = useTransform(scrollProgress, [0, 1], [0, 32]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 460;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = null;
    let phase = 0.4;

    const renderFrame = (angle) => {
      const cx = size / 2;
      const cy = size / 2;
      const R = 172;

      ctx.clearRect(0, 0, size, size);

      // Clip to spherical silhouette
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Base near-black spherical shading
      const baseGrad = ctx.createRadialGradient(
        cx + R * 0.48,
        cy - R * 0.28,
        R * 0.08,
        cx - R * 0.18,
        cy + R * 0.15,
        R * 1.35
      );
      baseGrad.addColorStop(0, '#271915');
      baseGrad.addColorStop(0.32, '#14131B');
      baseGrad.addColorStop(0.72, '#0A0A0F');
      baseGrad.addColorStop(1, '#040406');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Embossed charcoal brand pattern ("hero-brand-pattern": geodesic meridians + C2P glyphs)
      const cols = 12;
      const rows = 7;
      for (let r = 1; r < rows; r++) {
        const lat = (r / rows - 0.5) * Math.PI * 0.88;
        const y = cy + Math.sin(lat) * R;
        const ringRadius = Math.cos(lat) * R;

        // Subtle latitude groove
        ctx.beginPath();
        ctx.ellipse(cx, y, ringRadius, Math.max(2, ringRadius * 0.12), 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        ctx.stroke();

        for (let c = 0; c < cols; c++) {
          const lon = (c / cols) * Math.PI * 2 + angle;
          const depth = Math.cos(lon);
          if (depth < -0.15) continue;

          const x = cx + Math.sin(lon) * ringRadius;
          const scale = 0.55 + depth * 0.45;
          const alpha = Math.max(0, depth) * 0.19;

          ctx.save();
          ctx.translate(x, y);
          ctx.scale(scale * (0.45 + Math.abs(depth) * 0.55), scale);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.strokeStyle = `rgba(255, 90, 31, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1;

          // Alternate embossed diamond mark and "</>" code glyph
          if ((r + c) % 2 === 0) {
            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(8, 0);
            ctx.lineTo(0, 8);
            ctx.lineTo(-8, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.font = '600 10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('C2P', 0, 0);
          }
          ctx.restore();
        }
      }

      // Warm orange right rim light + subtle purple left wisp on sphere surface
      const rightRim = ctx.createRadialGradient(
        cx + R * 0.92,
        cy - R * 0.12,
        4,
        cx + R * 0.72,
        cy,
        R * 0.9
      );
      rightRim.addColorStop(0, 'rgba(255, 110, 50, 0.42)');
      rightRim.addColorStop(0.45, 'rgba(255, 90, 31, 0.12)');
      rightRim.addColorStop(1, 'transparent');
      ctx.fillStyle = rightRim;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      const leftRim = ctx.createRadialGradient(
        cx - R * 0.92,
        cy + R * 0.15,
        4,
        cx - R * 0.7,
        cy,
        R * 0.85
      );
      leftRim.addColorStop(0, 'rgba(139, 92, 246, 0.24)');
      leftRim.addColorStop(1, 'transparent');
      ctx.fillStyle = leftRim;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      ctx.restore();

      // Thin outer rim highlight
      ctx.beginPath();
      ctx.arc(cx, cy, R - 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    renderFrame(phase);

    if (prefersReducedMotion || !inView) {
      return;
    }

    const tick = () => {
      phase += 0.0028;
      renderFrame(phase);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full flex items-center justify-center pointer-events-none select-none"
    >
      {/* Luminous Warm-Orange Disc Offset Right (hero-orbit-glow) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: glowX }}
        className="absolute right-[6%] sm:right-[12%] md:right-[16%] top-1/2 -translate-y-1/2 w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-[#FF8A50] via-[#FF5A1F] to-[#B93815] opacity-85 blur-[2px] shadow-[0_0_110px_rgba(255,90,31,0.55)]"
      />
      <div className="absolute right-[4%] sm:right-[10%] top-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FF5A1F]/25 blur-[95px]" />

      {/* Centered Embossed Near-Black Sphere + Slender Orbital Ellipses */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: sphereScale, y: sphereY }}
        className="relative w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] lg:w-[460px] lg:h-[460px] flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          data-asset-id="hero-brand-pattern"
          className="w-full h-full relative z-10"
        />

        {/* Slender Elliptical Orbital Lines */}
        <motion.svg
          viewBox="0 0 600 600"
          style={prefersReducedMotion ? undefined : { rotate: orbitRotate }}
          data-asset-id="hero-orbit-glow"
          className="absolute inset-[-18%] w-[136%] h-[136%] z-20"
          fill="none"
        >
          <ellipse
            cx="300"
            cy="300"
            rx="272"
            ry="94"
            transform="rotate(-16 300 300)"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="246"
            ry="128"
            transform="rotate(22 300 300)"
            stroke="rgba(255, 90, 31, 0.38)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="545" cy="230" r="4" fill="#FF5A1F" />
          <circle cx="62" cy="365" r="3" fill="#8B5CF6" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
