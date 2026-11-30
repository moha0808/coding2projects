import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Users,
  Check,
  Award,
  BookOpen,
  MonitorPlay,
  Video,
  Wrench,
  GraduationCap,
  Code2,
  Clock,
  ShieldCheck,
  Sparkles,
  Laptop,
  Smartphone,
  Figma,
  Cpu,
  Star,
  Calendar,
  MapPin,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { AnimatedCounter, SectionTitle } from '../components/StartupUI';
import {
  HeroTechShowcase,
  AboutShowcaseVisual,
  CardVisualBanner,
} from '../components/TechVisuals';
import QuoteBlock from '../components/QuoteBlock';
import SubmissionModal from '../components/SubmissionModal';
import { useSite } from '../context/SiteContext';
import { useSeo } from '../utils/api';

const TECH_TICKER = [
  'Python Programming',
  'MERN Stack',
  'Flutter Apps',
  'Generative AI',
  'Machine Learning',
  'UI/UX with Figma',
  'Power BI & Analytics',
  'Java & Spring',
  'SQL & Cloud',
  'IoT & Cybersecurity',
];

const SERVICES = [
  {
    icon: MonitorPlay,
    tag: '01 • Training',
    title: 'Online Training',
    desc: 'Live interactive cohorts across 13 courses including Python, Java, MERN, Flutter, Figma, Power BI, AI/ML & Generative AI.',
    to: '/online-training',
  },
  {
    icon: Video,
    tag: '02 • Sessions',
    title: 'Webinars',
    desc: 'Expert-led technical webinars on AI, Cybersecurity, Cloud, Data Science & Career Development with recordings & certificates.',
    to: '/webinars',
  },
  {
    icon: Wrench,
    tag: '03 • Campus Labs',
    title: 'Technical Workshops',
    desc: 'Practical 1-day, 2-day, and 5-day college workshops in Python, AI/ML, IoT, Power BI, UI/UX, and Full Stack.',
    to: '/workshops',
  },
  {
    icon: GraduationCap,
    tag: '04 • Mentoring',
    title: 'Final Year Projects',
    desc: 'Guided BE/B.Tech, ME/M.Tech, MCA & BCA project mentoring so students understand, customize, and present their own work.',
    to: '/final-year-projects',
  },
  {
    icon: Code2,
    tag: '05 • Engineering',
    title: 'Freelance Development',
    desc: 'Affordable business websites, e-commerce stores, admin dashboards, and Android/iOS/Flutter mobile applications.',
    to: '/website-development',
  },
];

const WHY_CHOOSE = [
  { icon: Award, title: 'Affordable Pricing', desc: 'Student-friendly training fees & transparent startup quotes.' },
  { icon: BookOpen, title: 'Industry-Oriented Training', desc: 'Curricula designed around modern engineering workflows.' },
  { icon: UserCheck, title: 'Experienced Technical Mentors', desc: 'Guidance from practicing developers & architects.' },
  { icon: Laptop, title: 'Practical Learning', desc: 'Hands-on labs, debugging, and live architecture reviews.' },
  { icon: Code2, title: 'Real-Time Projects', desc: 'Deployable portfolio apps instead of toy exercises.' },
  { icon: ShieldCheck, title: 'Personalized Support', desc: 'Dedicated doubt clearing, code walkthroughs & viva prep.' },
  { icon: Clock, title: 'Flexible Programs', desc: 'Weekday, weekend & custom institutional schedules.' },
  { icon: Cpu, title: 'End-to-End Development', desc: 'From Figma wireframes to APIs, databases & cloud hosting.' },
];

const FINAL_YEAR_DOMAINS = [
  'Artificial Intelligence & Machine Learning',
  'Data Science & Data Analytics',
  'Python Projects',
  'Web Application Development',
  'Mobile Application Development',
  'Java Projects',
  'Cloud Computing',
  'Internet of Things (IoT)',
  'Cybersecurity',
  'Deep Learning',
  'Generative AI',
];

const FINAL_YEAR_SERVICES = [
  'Project idea selection',
  'Project architecture',
  'Frontend & Backend dev',
  'Database integration',
  'Documentation & research paper help',
  'Testing, Deployment & Viva mentoring',
];

export default function HomePage() {
  useSeo({
    title: 'Home',
    description:
      'Coding2Projects — Technology Made Simple. Online IT Training, Webinars, Technical Workshops, Guided Final Year Projects, and Affordable Website & Mobile App Development.',
  });

  const {
    stats,
    popularCourses,
    upcomingEvents,
    featuredProjects,
    testimonials,
  } = useSite();

  const [heroSlide, setHeroSlide] = useState(0);
  const [modalState, setModalState] = useState({
    open: false,
    type: 'course_enrollment',
    title: '',
    itemId: '',
    itemName: '',
  });

  const heroCards = [
    SERVICES[heroSlide % SERVICES.length],
    SERVICES[(heroSlide + 1) % SERVICES.length],
  ];

  const statItems = [
    { icon: Users, label: 'Students Trained', value: stats.students_trained },
    { icon: Video, label: 'Technical Sessions', value: stats.technical_sessions },
    { icon: Check, label: 'Projects Delivered', value: stats.projects_delivered },
    { icon: BookOpen, label: 'Technology Courses', value: stats.technology_courses },
  ];

  return (
    <div>
      {/* DARK FUTURISTIC HUD HERO SECTION (Exact Reference Layout) */}
      <section className="relative bg-gradient-to-br from-[#111524] via-[#151B2E] to-[#0D111C] text-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        {/* Ambient Radial Glow behind HUD Ring */}
        <div className="absolute right-[-10%] top-12 w-[520px] h-[520px] rounded-full bg-[#6366F1]/20 blur-[120px] pointer-events-none" />
        <div className="absolute left-[-8%] bottom-0 w-[380px] h-[380px] rounded-full bg-[#008CFF]/10 blur-[110px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Headline + Subtext + CTAs + Numbered Cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 text-left"
            >
              <h1 className="font-heading font-bold text-[32px] sm:text-5xl xl:text-[52px] text-white leading-[1.12] tracking-tight mb-5">
                Transform Your Ideas Into Real-World Technology.
              </h1>

              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
                Learn industry-ready skills, participate in expert-led workshops, build innovative
                final-year projects, and develop professional websites and mobile applications with
                Coding2Projects.
              </p>

              {/* CTA Row: Glowing Gradient Pill + Learn More */}
              <div className="flex flex-wrap items-center gap-5 mb-12">
                <Link
                  to="/online-training"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#6366F1] via-[#4F7BFF] to-[#008CFF] hover:opacity-95 text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-[0_8px_28px_rgba(99,102,241,0.45)] transition-all"
                >
                  Explore Our Services
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#38BDF8] transition-colors"
                >
                  Start Your Project
                  <Play className="w-3 h-3 fill-current" />
                </Link>
              </div>

              {/* Numbered Feature Cards + Slider Controls */}
              <div className="flex flex-col xl:flex-row xl:items-end gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  {heroCards.map((card, offset) => {
                    const num = ((heroSlide + offset) % SERVICES.length) + 1;
                    return (
                      <Link key={card.title} to={card.to} className="group block">
                        <div className="flex items-center gap-2.5 mb-2.5">
                          <span className="w-6 h-6 rounded-full border border-white/30 text-[11px] font-semibold text-white/90 flex items-center justify-center shrink-0">
                            {num}
                          </span>
                          <span className="h-px flex-1 bg-white/15 group-hover:bg-[#38BDF8]/60 transition-colors" />
                        </div>
                        <div className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] hover:from-white/[0.12] hover:to-white/[0.05] border border-white/10 hover:border-[#6366F1]/60 rounded-lg p-4 transition-all min-h-[112px]">
                          <h3 className="font-heading font-semibold text-sm text-white mb-1.5 group-hover:text-[#38BDF8] transition-colors">
                            {card.title}
                          </h3>
                          <p className="text-xs text-slate-300/80 leading-relaxed line-clamp-3">
                            {card.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Prev / Next Circle Arrows */}
                <div className="flex items-center gap-2.5 shrink-0 pb-1">
                  <button
                    type="button"
                    aria-label="Previous highlight"
                    onClick={() =>
                      setHeroSlide((i) => (i === 0 ? SERVICES.length - 1 : i - 1))
                    }
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next highlight"
                    onClick={() => setHeroSlide((i) => (i + 1) % SERVICES.length)}
                    className="w-9 h-9 rounded-full bg-gradient-to-r from-[#6366F1] to-[#008CFF] hover:opacity-90 text-white flex items-center justify-center shadow-[0_4px_16px_rgba(99,102,241,0.5)] transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Glowing 3D HUD Hologram + Bottom-Right Social Icons */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-between min-w-0">
              <div className="w-full">
                <HeroTechShowcase />
              </div>

              {/* Programming Language Logos */}
              <div className="flex items-center gap-3 mt-4 lg:mt-6">
                {/* Python */}
                <Link
                  to="/courses?search=Python"
                  title="Python Programming"
                  aria-label="Python Programming"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#008CFF] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M11.9 2C9.2 2 9.4 3.2 9.4 3.2v1.3h4.8v.5H7.5C5.6 5 5 6.3 5 8.1v2.6c0 1.8.6 3.1 2.5 3.1h1.5v-1.7c0-1.4 1.1-2.6 2.6-2.6h4.4c1.2 0 2.2-1 2.2-2.2V4.4C18.2 3 16.5 2 11.9 2zm-1.6 1.4c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zm1.8 18.6c2.7 0 2.5-1.2 2.5-1.2v-1.3H9.8V19h6.7c1.9 0 2.5-1.3 2.5-3.1v-2.6c0-1.8-.6-3.1-2.5-3.1H15v1.7c0 1.4-1.1 2.6-2.6 2.6H8c-1.2 0-2.2 1-2.2 2.2v2.9c0 1.4 1.7 2.4 6.3 2.4zm1.6-1.4c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" />
                  </svg>
                </Link>

                {/* Java */}
                <Link
                  to="/courses?search=Java"
                  title="Java Programming"
                  aria-label="Java Programming"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#008CFF] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 4c0 1.5 2 1.8 2 3.3M13.5 3.5c0 1.5 2 1.8 2 3.3" />
                    <path d="M5 10h10v4.5a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 5 14.5V10z" />
                    <path d="M15 11h2a2 2 0 0 1 0 4h-2" />
                    <path d="M4 21h12" />
                  </svg>
                </Link>

                {/* C++ */}
                <Link
                  to="/courses?search=C%20and%20C%2B%2B"
                  title="C and C++ Programming"
                  aria-label="C and C++ Programming"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#008CFF] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <span className="font-heading font-extrabold text-[11px] tracking-tight leading-none">
                    C++
                  </span>
                </Link>

                {/* JavaScript */}
                <Link
                  to="/courses?search=Full%20Stack"
                  title="JavaScript & Full Stack"
                  aria-label="JavaScript & Full Stack"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#008CFF] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <span className="font-heading font-extrabold text-xs tracking-tight leading-none">
                    JS
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN METRICS STRIP */}
      <section className="py-10 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {statItems.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-[#F7F9FC] border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#070D19]">
                      <AnimatedCounter target={s.value} />
                    </div>
                    <p className="text-[11px] sm:text-xs font-medium text-slate-500 leading-tight">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          {stats.stats_label && (
            <p className="text-[11px] text-center text-slate-400 mt-3">{stats.stats_label}</p>
          )}
        </div>
      </section>

      {/* AELINE TRUSTED / TECH TICKER */}
      <section className="py-6 bg-[#070D19] text-white overflow-hidden border-y border-slate-800">
        <div className="animate-aeline-marquee items-center gap-10">
          {[...TECH_TICKER, ...TECH_TICKER].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-heading font-semibold tracking-wide text-slate-300 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#008CFF]" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* OUR SERVICES BENTO GRID */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Our Services"
            title="Five Pillars Built Around Your Growth"
            subtitle="Designed for college students, freshers, startups, and small businesses."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title}
                  to={svc.to}
                  className="aeline-card p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold text-[#008CFF] bg-[#EFF6FF] px-3 py-1 rounded-full">
                        {svc.tag}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-[#F7F9FC] group-hover:bg-[#008CFF] text-[#072756] group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#070D19] mb-2.5 group-hover:text-[#008CFF] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#072756] group-hover:text-[#008CFF]">
                    Explore More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}

            {/* Dark Bento Quote CTA Card */}
            <div className="aeline-dark-surface aeline-grid-dark rounded-2xl p-7 text-white flex flex-col justify-between border border-slate-800 shadow-aeline-lg">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] bg-white/10 px-3 py-1 rounded-full mb-5">
                  <Sparkles className="w-3.5 h-3.5" /> Custom Solutions
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mb-3">
                  Need a Custom Website, App, or College Program?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your requirements and receive a tailored roadmap and transparent estimate.
                </p>
              </div>
              <Link to="/quote" className="btn-aeline-accent w-full mt-6 text-sm">
                Get a Free Quote <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT & WHY CHOOSE US (Aeline Approach Layout) */}
      <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/70">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionTitle
                eyebrow="Why Coding2Projects"
                title="Practical Engineering & Guided Mentorship Under One Roof"
                subtitle="We turn complex software concepts into clear, actionable steps—helping students become confident builders and helping businesses launch dependable digital products."
                className="mb-6"
              />
              <div className="flex flex-wrap gap-3">
                <Link to="/about" className="btn-aeline-primary text-sm">
                  About Our Team <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/register" className="btn-aeline-outline text-sm">
                  Student Registration
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <AboutShowcaseVisual />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.title} className="bg-white border border-slate-200/80 rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-[#070D19] mb-1">
                    {w.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{w.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Online Training"
              title="Popular Career-Ready Courses"
              className="mb-0"
            />
            <Link to="/courses" className="btn-aeline-outline text-sm shrink-0">
              View All 13+ Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {popularCourses.map((course) => (
              <div
                key={course.id}
                className="aeline-card overflow-hidden flex flex-col group"
              >
                <CardVisualBanner
                  theme={course.image_theme}
                  badge={course.badge || course.category}
                  subtitle={course.format}
                  title={course.title}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-2.5">
                    <span className="inline-flex items-center gap-1 text-[#008CFF] font-semibold">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                    <span>{course.level}</span>
                  </div>
                  <h4 className="font-heading font-bold text-xl text-[#070D19] mb-2 group-hover:text-[#008CFF] transition-colors">
                    {course.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                    {course.description}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      {course.format}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({
                          open: true,
                          type: 'course_enrollment',
                          title: 'Course Enrollment',
                          itemId: course.id,
                          itemName: course.title,
                        })
                      }
                      className="btn-aeline-primary text-xs py-2.5 px-5 shrink-0"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING WEBINARS & WORKSHOPS */}
      <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/70">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Live Schedule"
              title="Upcoming Webinars & Workshops"
              className="mb-0"
            />
            <div className="flex gap-2.5">
              <Link to="/webinars" className="btn-aeline-outline text-xs py-2.5 px-5">
                All Webinars
              </Link>
              <Link to="/workshops" className="btn-aeline-primary text-xs py-2.5 px-5">
                All Workshops
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((ev) => (
              <div
                key={ev.id}
                className="aeline-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#072756] text-white">
                      {ev.type}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        ev.status === 'Filling Fast'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {ev.status} • {ev.price}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-lg text-[#070D19] mb-2">{ev.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{ev.description}</p>
                </div>

                <div>
                  <div className="bg-[#F7F9FC] border border-slate-100 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700 font-medium mb-5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#008CFF]" />
                      <span>{ev.date_time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-[#008CFF]" />
                      <span>{ev.speaker_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#008CFF]" />
                      <span>
                        {ev.mode} • {ev.duration_label}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setModalState({
                        open: true,
                        type: 'event_registration',
                        title: `${ev.type === 'webinar' ? 'Webinar' : 'Workshop'} Registration`,
                        itemId: ev.id,
                        itemName: ev.title,
                      })
                    }
                    className="btn-aeline-accent w-full text-xs py-3"
                  >
                    Register Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL YEAR PROJECT SOLUTIONS (Aeline Dark Bento Container) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="aeline-dark-surface aeline-grid-dark rounded-3xl p-8 sm:p-12 lg:p-14 text-white border border-slate-800 shadow-aeline-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <SectionTitle
                  lightText
                  eyebrow="Guided Academic Mentoring"
                  title="Build Your Final Year Project With Confidence."
                  subtitle="Structured for BE/B.Tech, ME/M.Tech, MCA, BCA & B.Sc students. We emphasize guided academic development so you understand, customize, and defend your own project."
                  className="mb-6"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {FINAL_YEAR_SERVICES.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#008CFF] shrink-0" strokeWidth={2.5} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link to="/final-year-projects" className="btn-aeline-accent text-sm">
                    Discuss Your Project <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link to="/quote" className="btn-aeline-dark-outline text-sm">
                    Book Architecture Call
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8">
                <h4 className="font-heading font-bold text-base text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#008CFF]" />
                  11 Supported Academic Domains
                </h4>
                <div className="flex flex-wrap gap-2">
                  {FINAL_YEAR_DOMAINS.map((domain) => (
                    <span
                      key={domain}
                      className="text-xs font-medium px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-slate-200"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FREELANCE DEVELOPMENT */}
      <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/70">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Software Studio"
                title="Your Digital Ideas. Our Development Expertise."
                subtitle="Affordable, production-ready websites, mobile apps, UI/UX systems, and custom API integrations for startups, colleges, and businesses."
                className="mb-6"
              />
              <Link to="/quote" className="btn-aeline-primary text-sm">
                Get a Free Quote <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: Laptop,
                  title: 'Website Development',
                  desc: 'Business, Portfolio, E-Commerce, College/School portals, Landing Pages & Admin Dashboards.',
                  to: '/website-development',
                },
                {
                  icon: Smartphone,
                  title: 'Mobile App Development',
                  desc: 'Android, iOS & Flutter cross-platform booking, education, e-commerce, and business apps.',
                  to: '/mobile-app-development',
                },
                {
                  icon: Figma,
                  title: 'UI/UX Design & Prototyping',
                  desc: 'Figma prototypes, SaaS design systems, website redesigns & user flow optimization.',
                  to: '/website-development',
                },
                {
                  icon: Cpu,
                  title: 'Custom Software & APIs',
                  desc: 'REST APIs, Firebase & SQL databases, hosting deployment & ongoing maintenance.',
                  to: '/quote',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="aeline-card p-6 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] group-hover:bg-[#008CFF] text-[#008CFF] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-lg text-[#070D19] mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Portfolio"
              title="Featured Projects & Solutions"
              className="mb-0"
            />
            <Link to="/projects" className="btn-aeline-outline text-sm shrink-0">
              Explore Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((proj) => (
              <div key={proj.id} className="aeline-card overflow-hidden flex flex-col">
                <CardVisualBanner
                  theme={proj.image_theme}
                  badge={proj.category}
                  subtitle={proj.client_or_domain}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-heading font-bold text-xl text-[#070D19] mb-2">
                    {proj.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(proj.tech_stack || []).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-semibold px-2.5 py-1 bg-[#F7F9FC] border border-slate-200 text-slate-700 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/projects?highlight=${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#008CFF] hover:text-[#072756]"
                  >
                    View Case Study <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#F7F9FC] border-t border-slate-200/70">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Testimonials"
            title="Trusted by Students, Colleges & Founders"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="aeline-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400 mb-4">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">&quot;{t.quote}&quot;</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#072756] text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-sm text-[#070D19]">{t.name}</h5>
                    <p className="text-[11px] text-slate-500">
                      {t.role} • {t.company_or_college}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE FORM */}
      <QuoteBlock />

      {/* BOTTOM CONVERSION CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="aeline-dark-surface aeline-grid-dark rounded-3xl px-6 py-14 sm:p-16 text-center text-white border border-slate-800 shadow-aeline-lg">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
              Have an Idea? Let&apos;s Build Something Amazing!
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-base sm:text-lg">
              Connect with Coding2Projects to enroll in an upcoming technical batch, host a campus
              workshop, or launch your website and mobile application.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/contact" className="btn-aeline-accent px-7 py-3.5 text-sm">
                Contact Our Team
              </Link>
              <Link to="/courses" className="btn-aeline-dark-outline px-7 py-3.5 text-sm">
                Start Learning
              </Link>
              <Link to="/quote" className="btn-aeline-dark-outline px-7 py-3.5 text-sm">
                Get a Project Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SubmissionModal
        open={modalState.open}
        onClose={() => setModalState((s) => ({ ...s, open: false }))}
        type={modalState.type}
        title={modalState.title}
        itemId={modalState.itemId}
        itemName={modalState.itemName}
      />
    </div>
  );
}
