import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function BrandLogo({ onDark = false, size = 'md' }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3 group shrink-0">
      <div
        className={`rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.03] ${
          onDark ? 'bg-white px-2.5 py-1.5 shadow-sm' : 'bg-white px-1 py-0.5'
        }`}
      >
        <img
          src="/logo.jpg"
          alt="Coding2Projects — Technology Made Simple"
          className={`${
            size === 'lg' ? 'h-11 sm:h-14 w-auto' : 'h-8 sm:h-10 md:h-11 w-auto'
          } object-contain`}
        />
      </div>
    </Link>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
  lightText = false,
  className = '',
}) {
  return (
    <div className={`${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-8 sm:mb-10 ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full mb-3.5 sm:mb-4 ${
            lightText
              ? 'bg-white/10 text-[#38BDF8] border border-white/15'
              : 'bg-[#EFF6FF] text-[#008CFF] border border-[#008CFF]/20'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading font-bold tracking-tight leading-[1.15] text-2xl sm:text-4xl lg:text-[42px] ${
          lightText ? 'text-white' : 'text-[#070D19]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 sm:mt-4 text-sm sm:text-base lg:text-lg leading-relaxed ${
            lightText ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHeader({ title, breadcrumb, subtitle }) {
  return (
    <section className="aeline-hero-bg aeline-grid-subtle pt-28 pb-12 sm:pt-36 sm:pb-16 md:pt-40 md:pb-20 border-b border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-widest bg-white border border-slate-200 text-slate-600 px-3.5 sm:px-4 py-1.5 rounded-full mb-5 shadow-sm">
            <Link to="/" className="hover:text-[#008CFF] transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-[#008CFF]">{breadcrumb || title}</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#070D19] tracking-tight leading-[1.12] mb-4 sm:mb-5">
            {title}
          </h1>
          {subtitle && (
            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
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
