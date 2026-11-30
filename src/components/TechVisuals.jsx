import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  Terminal,
  ShieldCheck,
  BarChart3,
  Bot,
  Figma,
  Code2,
} from 'lucide-react';

const ORBIT_LANGUAGES = [
  {
    name: 'Python',
    to: '/courses?search=Python',
    pos: 'top-[10%] left-[12%] sm:top-[8%] sm:left-[14%]',
    delay: 0,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-[#38BDF8]">
        <path d="M11.9 2C9.2 2 9.4 3.2 9.4 3.2v1.3h4.8v.5H7.5C5.6 5 5 6.3 5 8.1v2.6c0 1.8.6 3.1 2.5 3.1h1.5v-1.7c0-1.4 1.1-2.6 2.6-2.6h4.4c1.2 0 2.2-1 2.2-2.2V4.4C18.2 3 16.5 2 11.9 2zm-1.6 1.4c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zm1.8 18.6c2.7 0 2.5-1.2 2.5-1.2v-1.3H9.8V19h6.7c1.9 0 2.5-1.3 2.5-3.1v-2.6c0-1.8-.6-3.1-2.5-3.1H15v1.7c0 1.4-1.1 2.6-2.6 2.6H8c-1.2 0-2.2 1-2.2 2.2v2.9c0 1.4 1.7 2.4 6.3 2.4zm1.6-1.4c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" />
      </svg>
    ),
  },
  {
    name: 'Java',
    to: '/courses?search=Java',
    pos: 'top-[4%] right-[16%] sm:top-[5%] sm:right-[18%]',
    delay: 0.4,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 text-[#FBBF24]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4c0 1.5 2 1.8 2 3.3M13.5 3.5c0 1.5 2 1.8 2 3.3" />
        <path d="M5 10h10v4.5a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 5 14.5V10z" />
        <path d="M15 11h2a2 2 0 0 1 0 4h-2" />
        <path d="M4 21h12" />
      </svg>
    ),
  },
  {
    name: 'React',
    to: '/courses?search=Full%20Stack',
    pos: 'top-[42%] right-[2%] sm:right-[3%]',
    delay: 0.8,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 text-[#38BDF8]" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'JS',
    to: '/courses?search=MERN',
    pos: 'bottom-[12%] right-[12%] sm:bottom-[10%] sm:right-[15%]',
    delay: 1.2,
    icon: <span className="font-heading font-extrabold text-[11px] sm:text-xs text-[#FACC15]">JS</span>,
  },
  {
    name: 'C++',
    to: '/courses?search=C%20and%20C%2B%2B',
    pos: 'bottom-[8%] left-[16%] sm:bottom-[7%] sm:left-[18%]',
    delay: 1.6,
    icon: <span className="font-heading font-extrabold text-[10px] sm:text-[11px] text-[#A5B4FC]">C++</span>,
  },
  {
    name: 'SQL',
    to: '/courses?search=SQL',
    pos: 'top-[45%] left-[2%] sm:left-[3%]',
    delay: 2.0,
    icon: <Database className="w-4 h-4 sm:w-5 sm:h-5 text-[#34D399]" />,
  },
];

export function HeroTechShowcase() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto aspect-[4/3] flex items-center justify-center select-none">
      {/* Radiant Indigo & Cyan Core Aura matching Reference Image */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#6366F1]/40 via-[#008CFF]/35 to-[#38BDF8]/30 blur-3xl pointer-events-none" />
      <div className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#38BDF8]/65 blur-2xl pointer-events-none animate-pulse" />

      {/* 3D Perspective Holographic HUD Rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] flex items-center justify-center"
          style={{ transform: 'rotateX(60deg) rotateZ(-14deg)', transformStyle: 'preserve-3d' }}
        >
          {/* Outer Rotating Segmented Ring */}
          <motion.svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            <defs>
              <linearGradient id="hudRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#6366F1" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#008CFF" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="188"
              fill="none"
              stroke="rgba(129, 140, 248, 0.25)"
              strokeWidth="1.5"
            />
            <circle
              cx="200"
              cy="200"
              r="174"
              fill="none"
              stroke="url(#hudRingGrad)"
              strokeWidth="4"
              strokeDasharray="46 18 16 14 78 24"
              strokeLinecap="round"
            />
            <circle
              cx="200"
              cy="200"
              r="156"
              fill="none"
              stroke="rgba(56, 189, 248, 0.45)"
              strokeWidth="2"
              strokeDasharray="6 10"
            />
          </motion.svg>

          {/* Middle Counter-Rotating Ring */}
          <motion.svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="200"
              cy="200"
              r="134"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeDasharray="55 22 25 18 90 30"
              strokeOpacity="0.8"
            />
            <circle
              cx="200"
              cy="200"
              r="116"
              fill="none"
              stroke="rgba(199, 210, 254, 0.55)"
              strokeWidth="1.5"
              strokeDasharray="24 14"
            />
          </motion.svg>

          {/* Inner Core Ring */}
          <motion.svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="200"
              cy="200"
              r="92"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="5"
              strokeDasharray="34 14 14 14"
            />
            <circle
              cx="200"
              cy="200"
              r="72"
              fill="rgba(56, 189, 248, 0.14)"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="2"
            />
          </motion.svg>
        </div>

        {/* Center Radiant Energy Sphere with Code Emblem */}
        <div className="absolute w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-white via-[#7DD3FC] to-[#6366F1] shadow-[0_0_65px_rgba(56,189,248,0.95)] flex items-center justify-center pointer-events-none">
          <Code2 className="w-8 h-8 sm:w-11 sm:h-11 text-[#072756]/85" strokeWidth={2.5} />
        </div>

        {/* Orbiting Programming Language Medallions around the Circle */}
        {ORBIT_LANGUAGES.map((lang) => (
          <motion.div
            key={lang.name}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.4, delay: lang.delay, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute ${lang.pos} z-20`}
          >
            <Link
              to={lang.to}
              title={`Explore ${lang.name} Courses`}
              className="group flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full bg-[#12182B]/90 backdrop-blur-md border border-[#38BDF8]/40 hover:border-white shadow-[0_6px_22px_rgba(0,140,255,0.35)] transition-all hover:scale-105"
            >
              <span className="flex items-center justify-center">{lang.icon}</span>
              <span className="text-[10px] sm:text-xs font-heading font-semibold text-white/95 group-hover:text-[#38BDF8]">
                {lang.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function AboutShowcaseVisual() {
  return (
    <div className="aeline-dark-surface aeline-grid-dark rounded-3xl p-7 sm:p-9 text-white h-full flex flex-col justify-between border border-slate-800 shadow-aeline-lg">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#008CFF]/20 text-[#38BDF8] border border-[#008CFF]/30 mb-5">
          <Terminal className="w-3.5 h-3.5" /> Our Approach
        </span>
        <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
          Where Practical Mentorship Meets Real Engineering
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          From beginner programming foundations to full-stack deployments, guided final-year
          capstones, and startup products—every engagement prioritizes clarity and real outcomes.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 my-7">
        {[
          { icon: Globe, label: 'Web Platforms', sub: 'React, Node, SaaS' },
          { icon: Smartphone, label: 'Mobile Apps', sub: 'Flutter, Android, iOS' },
          { icon: Bot, label: 'AI & GenAI', sub: 'Python, ML, RAG' },
          { icon: BarChart3, label: 'Data & BI', sub: 'Power BI, SQL' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="bg-white/[0.05] border border-white/10 rounded-2xl p-4 hover:border-[#008CFF]/50 transition-colors"
            >
              <Icon className="w-5 h-5 text-[#008CFF] mb-2" />
              <div className="font-heading font-semibold text-sm text-white">{item.label}</div>
              <div className="text-xs text-slate-400">{item.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-2xl px-4 py-3 text-xs">
        <span className="font-semibold text-white">Coding2Projects — Technology Made Simple</span>
        <span className="px-2.5 py-1 rounded-full bg-[#008CFF] text-white font-semibold">
          Mentor-Led
        </span>
      </div>
    </div>
  );
}

const THEME_MAP = {
  python: { bg: 'from-[#072756] to-[#0E4A8F]', accent: '#38BDF8', icon: Terminal, tag: 'PYTHON' },
  java: { bg: 'from-[#072756] to-[#1E3A5F]', accent: '#60A5FA', icon: Layers, tag: 'JAVA' },
  cpp: { bg: 'from-[#070D19] to-[#17325C]', accent: '#008CFF', icon: Cpu, tag: 'C / C++' },
  fullstack: { bg: 'from-[#072756] to-[#006FD6]', accent: '#FFFFFF', icon: Globe, tag: 'FULL STACK' },
  mern: { bg: 'from-[#070D19] to-[#0A4D68]', accent: '#38BDF8', icon: Layers, tag: 'MERN STACK' },
  flutter: { bg: 'from-[#072756] to-[#0284C7]', accent: '#E0F2FE', icon: Smartphone, tag: 'FLUTTER' },
  figma: { bg: 'from-[#0F172A] to-[#312E81]', accent: '#A5B4FC', icon: Figma, tag: 'UI / UX' },
  analytics: { bg: 'from-[#072756] to-[#0369A1]', accent: '#38BDF8', icon: BarChart3, tag: 'ANALYTICS' },
  powerbi: { bg: 'from-[#0F172A] to-[#1E3A8A]', accent: '#FBBF24', icon: BarChart3, tag: 'POWER BI' },
  sql: { bg: 'from-[#070D19] to-[#1E40AF]', accent: '#60A5FA', icon: Database, tag: 'SQL & DB' },
  aiml: { bg: 'from-[#070D19] to-[#072756]', accent: '#008CFF', icon: Cpu, tag: 'AI & ML' },
  genai: { bg: 'from-[#070D19] to-[#005BB5]', accent: '#38BDF8', icon: Bot, tag: 'GEN AI' },
  web: { bg: 'from-[#072756] to-[#0284C7]', accent: '#FFFFFF', icon: Globe, tag: 'WEB DEV' },
  dashboard: { bg: 'from-[#070D19] to-[#072756]', accent: '#38BDF8', icon: BarChart3, tag: 'SAAS UI' },
  mobile: { bg: 'from-[#072756] to-[#0369A1]', accent: '#E0F2FE', icon: Smartphone, tag: 'MOBILE APP' },
  ai: { bg: 'from-[#070D19] to-[#1D4ED8]', accent: '#93C5FD', icon: Bot, tag: 'DEEP LEARNING' },
  ecommerce: { bg: 'from-[#072756] to-[#0F766E]', accent: '#5EEAD4', icon: Globe, tag: 'E-COMMERCE' },
  iot: { bg: 'from-[#070D19] to-[#065F46]', accent: '#34D399', icon: Cpu, tag: 'IOT + CLOUD' },
  portal: { bg: 'from-[#072756] to-[#1E3A8A]', accent: '#38BDF8', icon: ShieldCheck, tag: 'PORTAL' },
};

const COURSE_IMAGE_THEMES = new Set([
  'python',
  'java',
  'cpp',
  'fullstack',
  'mern',
  'flutter',
  'figma',
  'analytics',
  'powerbi',
  'sql',
  'aiml',
  'genai',
  'web',
]);

export function CardVisualBanner({ theme = 'web', badge = '', subtitle = '', title = '' }) {
  const cfg = THEME_MAP[theme] || THEME_MAP.web;
  const Icon = cfg.icon;
  const hasCourseImage = COURSE_IMAGE_THEMES.has(theme);

  if (hasCourseImage) {
    return (
      <div className="relative h-48 bg-[#070D19] overflow-hidden">
        <img
          src={`/images/courses/${theme}.svg`}
          alt={title || badge || cfg.tag}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070D19]/80 via-transparent to-transparent pointer-events-none" />
        {badge && (
          <span className="absolute top-3.5 right-3.5 bg-[#008CFF] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
            {badge}
          </span>
        )}
        {subtitle && (
          <p className="absolute bottom-3 left-4 right-4 text-[11px] font-medium text-white/90 truncate">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative h-44 bg-gradient-to-br ${cfg.bg} aeline-grid-dark overflow-hidden flex flex-col justify-between p-5`}
    >
      <div
        className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: cfg.accent }}
      />
      <div className="flex items-center justify-between relative z-10">
        <span className="bg-white/15 backdrop-blur-sm border border-white/20 text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
          {badge || cfg.tag}
        </span>
        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
          <Icon className="w-5 h-5" style={{ color: cfg.accent }} />
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <div className="space-y-1.5 flex-1">
          <div className="h-1.5 w-2/3 rounded-full bg-white/25" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
          {subtitle && (
            <p className="text-[11px] font-mono text-white/80 pt-1 truncate">{subtitle}</p>
          )}
        </div>
        <span className="text-[11px] font-mono font-semibold tracking-widest text-white/70">
          {cfg.tag}
        </span>
      </div>
    </div>
  );
}
