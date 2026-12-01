import React from 'react';
import {
  Cpu,
  Database,
  Globe,
  Layers,
  Smartphone,
  Terminal,
  ShieldCheck,
  BarChart3,
  Bot,
  Figma,
} from 'lucide-react';

export function AboutShowcaseVisual() {
  return (
    <div className="bg-[#0D0D12] border border-white/10 rounded-3xl p-7 sm:p-9 text-white h-full flex flex-col justify-between relative overflow-hidden">
      <div className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-[#FF5A1F]/15 blur-3xl pointer-events-none" />
      <div className="absolute -left-14 -bottom-14 w-48 h-48 rounded-full bg-[#8B5CF6]/15 blur-3xl pointer-events-none" />
      <div className="relative z-10">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] border border-[#FF5A1F]/30 mb-5">
          <Terminal className="w-3.5 h-3.5" /> Engineering Studio
        </span>
        <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
          Where Practical Mentorship Meets Real Engineering
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed">
          From beginner programming foundations to full-stack deployments, guided final-year
          capstones, and startup products—every engagement prioritizes clarity and real outcomes.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3.5 my-7">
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
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 hover:border-[#FF5A1F]/40 transition-colors"
            >
              <Icon className="w-5 h-5 text-[#FF5A1F] mb-2" />
              <div className="font-heading font-semibold text-sm text-white">{item.label}</div>
              <div className="text-xs text-zinc-400">{item.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 flex items-center justify-between bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-xs">
        <span className="font-semibold text-white">Coding2Projects — Technology Made Simple</span>
        <span className="px-2.5 py-1 rounded-full bg-[#FF5A1F] text-white font-semibold">
          Mentor-Led
        </span>
      </div>
    </div>
  );
}

const THEME_MAP = {
  python: { icon: Terminal, tag: 'PYTHON', accent: '#FF5A1F' },
  java: { icon: Layers, tag: 'JAVA', accent: '#FF7847' },
  cpp: { icon: Cpu, tag: 'C / C++', accent: '#8B5CF6' },
  fullstack: { icon: Globe, tag: 'FULL STACK', accent: '#FF5A1F' },
  mern: { icon: Layers, tag: 'MERN STACK', accent: '#FF5A1F' },
  flutter: { icon: Smartphone, tag: 'FLUTTER', accent: '#8B5CF6' },
  figma: { icon: Figma, tag: 'UI / UX', accent: '#8B5CF6' },
  analytics: { icon: BarChart3, tag: 'ANALYTICS', accent: '#FF5A1F' },
  powerbi: { icon: BarChart3, tag: 'POWER BI', accent: '#FBBF24' },
  sql: { icon: Database, tag: 'SQL & DB', accent: '#8B5CF6' },
  aiml: { icon: Cpu, tag: 'AI & ML', accent: '#FF5A1F' },
  genai: { icon: Bot, tag: 'GEN AI', accent: '#FF5A1F' },
  web: { icon: Globe, tag: 'WEB DEV', accent: '#FF5A1F' },
  dashboard: { icon: BarChart3, tag: 'SAAS UI', accent: '#FF5A1F' },
  mobile: { icon: Smartphone, tag: 'MOBILE APP', accent: '#8B5CF6' },
  ai: { icon: Bot, tag: 'DEEP LEARNING', accent: '#FF5A1F' },
  ecommerce: { icon: Globe, tag: 'E-COMMERCE', accent: '#FF5A1F' },
  iot: { icon: Cpu, tag: 'IOT + CLOUD', accent: '#8B5CF6' },
  portal: { icon: ShieldCheck, tag: 'PORTAL', accent: '#FF5A1F' },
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
      <div className="relative h-48 bg-[#09090D] overflow-hidden border-b border-white/10">
        <img
          src={`/images/courses/${theme}.svg`}
          alt={title || badge || cfg.tag}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-transparent to-transparent pointer-events-none" />
        {badge && (
          <span className="absolute top-3.5 right-3.5 bg-[#FF5A1F] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
        {subtitle && (
          <p className="absolute bottom-3 left-4 right-4 text-[11px] font-medium text-zinc-200 truncate">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-44 bg-[#0A0A0F] studio-grid-lines overflow-hidden flex flex-col justify-between p-5 border-b border-white/10">
      <div
        className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: cfg.accent }}
      />
      <div className="flex items-center justify-between relative z-10">
        <span className="bg-white/[0.08] border border-white/15 text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
          {badge || cfg.tag}
        </span>
        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/15 flex items-center justify-center">
          <Icon className="w-5 h-5" style={{ color: cfg.accent }} />
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <div className="space-y-1.5 flex-1">
          <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          {subtitle && (
            <p className="text-[11px] font-mono text-zinc-300 pt-1 truncate">{subtitle}</p>
          )}
        </div>
        <span className="text-[11px] font-mono font-semibold tracking-widest text-zinc-400">
          {cfg.tag}
        </span>
      </div>
    </div>
  );
}
