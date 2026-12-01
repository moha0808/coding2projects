import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

export function BrandLogo({ size = 'md' }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3 group shrink-0">
      <div className="rounded-xl overflow-hidden bg-white px-2 py-1 shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
        <img
          src="/logo.jpg"
          alt="Coding2Projects — Technology Made Simple"
          className={`${
            size === 'lg' ? 'h-11 sm:h-12 w-auto' : 'h-8 sm:h-9 w-auto'
          } object-contain`}
        />
      </div>
    </Link>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  heavyTitle = '',
  subtitle,
  centered = false,
  className = '',
}) {
  return (
    <div className={`${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-10 sm:mb-12 ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5A1F] mb-3.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading tracking-tight leading-[1.12] text-3xl sm:text-4xl lg:text-[44px] text-white">
        {heavyTitle ? (
          <>
            <span className="font-light text-zinc-200 block sm:inline">{title} </span>
            <span className="font-extrabold text-white">{heavyTitle}</span>
          </>
        ) : (
          <span className="font-bold text-white">{title}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export function PageHeader({ title, breadcrumb, subtitle }) {
  return (
    <section className="studio-hero-canvas studio-grid-lines pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] bg-white/[0.05] border border-white/10 text-zinc-400 px-4 py-1.5 rounded-full mb-5">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-[#FF5A1F]">{breadcrumb || title}</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.1] mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-zinc-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function AnimatedCounter({ target, suffix = '+' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const end = Math.max(0, Number(target) || 0);
    const duration = 1100;
    const startTime = performance.now();

    let rafId;
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(end * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
