import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Users,
  Check,
  BookOpen,
  Video,
  Clock,
  Star,
  Calendar,
  MapPin,
  UserCheck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { AnimatedCounter, SectionTitle } from '../components/StartupUI';
import HeroSphere3D from '../components/HeroSphere3D';
import { CardVisualBanner } from '../components/TechVisuals';
import QuoteBlock from '../components/QuoteBlock';
import SubmissionModal from '../components/SubmissionModal';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useSite } from '../context/SiteContext';
import { useSeo } from '../utils/api';

const PROJECT_MOSAIC_COVERS = [
  { assetId: 'project-01-cover', src: '/images/studio/project-01-cover.svg' },
  { assetId: 'project-02-cover', src: '/images/studio/project-02-cover.svg' },
  { assetId: 'project-03-cover', src: '/images/studio/project-03-cover.svg' },
  { assetId: 'project-04-cover', src: '/images/studio/project-04-cover.svg' },
];

export default function HomePage() {
  useSeo({
    title: 'Home',
    description:
      'Coding2Projects — Technology Made Simple. Online IT Training, Webinars, Technical Workshops, Guided Final Year Projects, and Website & Mobile App Development.',
  });

  const {
    stats,
    popularCourses,
    upcomingEvents,
    featuredProjects,
    testimonials,
  } = useSite();

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const [openFaq, setOpenFaq] = useState(0);
  const [modalState, setModalState] = useState({
    open: false,
    type: 'course_enrollment',
    title: '',
    itemId: '',
    itemName: '',
  });

  const statItems = [
    { icon: Users, label: 'Students Trained', value: stats.students_trained },
    { icon: Video, label: 'Technical Sessions', value: stats.technical_sessions },
    { icon: Check, label: 'Projects Delivered', value: stats.projects_delivered },
    { icon: BookOpen, label: 'Technology Courses', value: stats.technology_courses },
  ];

  const mosaicPrimary = featuredProjects[0];
  const mosaicSecondary = featuredProjects.slice(1, 4);

  return (
    <div className="bg-[#060608] text-zinc-300">
      {/* 1. HERO: Near-Black Canvas + Purple Left / Orange Right + Centered 3D Embossed Sphere */}
      <section
        ref={heroRef}
        className="studio-hero-canvas relative min-h-[680px] lg:min-h-[92vh] pt-28 pb-16 sm:pt-36 sm:pb-20 flex flex-col justify-between overflow-hidden border-b border-white/10"
      >
        {/* Centered Layered 3D Sphere Behind Foreground Text */}
        <div className="lg:absolute lg:inset-0 flex items-center justify-center z-0 order-2 lg:order-none my-8 lg:my-0 pointer-events-none">
          <HeroSphere3D scrollProgress={scrollYProgress} />
        </div>

        {/* Foreground Typography & CTAs */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex-1 flex items-center order-1 lg:order-none">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 bg-black/50 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
              {STUDIO_CONFIG.hero.eyebrow}
            </p>

            <h1 className="font-heading tracking-tight leading-[1.06] text-4xl sm:text-6xl xl:text-[68px] text-white mb-6">
              <span className="font-light text-zinc-200 block">
                {STUDIO_CONFIG.hero.headlineLight}
              </span>
              <span className="font-extrabold text-white block">
                {STUDIO_CONFIG.hero.headlineHeavy}
              </span>
            </h1>

            <p className="text-zinc-300/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mb-8 bg-black/25 backdrop-blur-[2px] rounded-xl p-1 -m-1">
              {STUDIO_CONFIG.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <Link
                to={STUDIO_CONFIG.hero.primaryCta.to}
                className="btn-studio-orange px-7 py-3.5 text-sm"
              >
                {STUDIO_CONFIG.hero.primaryCta.label}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to={STUDIO_CONFIG.hero.secondaryCta.to}
                className="btn-studio-outline px-7 py-3.5 text-sm bg-black/30 backdrop-blur-sm"
              >
                {STUDIO_CONFIG.hero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10 pt-6 order-3 flex items-center justify-between text-xs text-zinc-400">
          <a
            href="#services"
            className="inline-flex items-center gap-2 hover:text-[#FF5A1F] transition-colors"
          >
            <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
            <span className="uppercase tracking-[0.18em] text-[11px] font-medium">
              {STUDIO_CONFIG.hero.scrollCue}
            </span>
          </a>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            EdTech • Academic Mentoring • Software Studio
          </span>
        </div>
      </section>

      {/* VERIFIED METRICS BAR */}
      <section className="py-10 bg-[#08080C] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {statItems.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-[#0D0D12] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                      <AnimatedCounter target={s.value} />
                    </div>
                    <p className="text-xs font-medium text-zinc-400">{s.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {stats.stats_label && (
            <p className="text-[11px] text-center text-zinc-500 mt-3">{stats.stats_label}</p>
          )}
        </div>
      </section>

      {/* 2. SIX-SERVICE PRESENTATION (3 Desktop Columns, Thumbnails, Fine Dividers, Feature Lists, Arrow Links) */}
      <section id="services" className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            eyebrow="Our Capabilities"
            title="Six Services Built for"
            heavyTitle="Learners & Digital Teams"
            subtitle="Structured online training, expert webinars, campus workshops, guided academic mentoring, and full-cycle web & mobile development."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_CONFIG.sixServices.map((svc) => (
              <Link
                key={svc.id}
                to={svc.to}
                className="studio-card overflow-hidden flex flex-col group"
              >
                <div className="relative h-48 bg-[#0A0A0F] overflow-hidden border-b border-white/10">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    data-asset-id={svc.assetId}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-[#FF5A1F]">
                    {svc.number}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-[#FF5A1F] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mb-5">{svc.summary}</p>
                    <ul className="space-y-2 pt-4 border-t border-white/10">
                      {svc.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-zinc-300">
                          <span className="w-1 h-1 rounded-full bg-[#FF5A1F] mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#FF5A1F]">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORK / PORTFOLIO ASYMMETRIC CARD MOSAIC (Tall Featured Left + Smaller Stacked Right) */}
      <section className="py-20 bg-[#0A0A0F] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Selected Work"
              title="Portfolio &"
              heavyTitle="Delivered Solutions"
              className="mb-0"
            />
            <Link to="/projects" className="btn-studio-outline text-xs py-2.5 px-5 shrink-0">
              View All Projects <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Tall Featured Project */}
            {mosaicPrimary && (
              <Link
                to={`/projects?highlight=${mosaicPrimary.slug}`}
                className="lg:col-span-6 studio-card overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-64 sm:h-80 lg:h-[360px] bg-[#09090D] overflow-hidden border-b border-white/10">
                  <img
                    src={PROJECT_MOSAIC_COVERS[0].src}
                    alt={mosaicPrimary.title}
                    data-asset-id={PROJECT_MOSAIC_COVERS[0].assetId}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FF5A1F] text-white">
                    Featured • {mosaicPrimary.category}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-zinc-400 mb-1.5">{mosaicPrimary.client_or_domain}</p>
                    <h3 className="font-heading font-bold text-2xl text-white mb-3 group-hover:text-[#FF5A1F] transition-colors">
                      {mosaicPrimary.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {mosaicPrimary.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {(mosaicPrimary.tech_stack || []).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#FF5A1F] inline-flex items-center gap-1">
                      Case Study <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Smaller Stacked Project Cards */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {mosaicSecondary.map((proj, idx) => {
                const cover = PROJECT_MOSAIC_COVERS[idx + 1] || PROJECT_MOSAIC_COVERS[1];
                return (
                  <Link
                    key={proj.id}
                    to={`/projects?highlight=${proj.slug}`}
                    className="studio-card overflow-hidden grid grid-cols-1 sm:grid-cols-12 group flex-1"
                  >
                    <div className="sm:col-span-5 h-44 sm:h-auto bg-[#09090D] overflow-hidden border-b sm:border-b-0 sm:border-r border-white/10">
                      <img
                        src={cover.src}
                        alt={proj.title}
                        data-asset-id={cover.assetId}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FF5A1F]">
                          {proj.category}
                        </span>
                        <h4 className="font-heading font-bold text-lg text-white mt-1 mb-1.5 group-hover:text-[#FF5A1F] transition-colors">
                          {proj.title}
                        </h4>
                        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                          {proj.description}
                        </p>
                      </div>
                      <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-300">
                        <span className="truncate">{(proj.tech_stack || []).slice(0, 3).join(' • ')}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOUR-STEP PROCESS */}
      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="How We Work"
            title="A Four-Step"
            heavyTitle="Engineering Process"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STUDIO_CONFIG.processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-[#0D0D12] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading font-extrabold text-3xl text-[#FF5A1F] block mb-4">
                    {step.step}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                </div>
                <div className="mt-6 h-px bg-gradient-to-r from-[#FF5A1F]/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POPULAR COURSES (With Related Illustrations, No Prices) */}
      <section className="py-20 bg-[#0A0A0F] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Online Training"
              title="Popular"
              heavyTitle="Technology Courses"
              className="mb-0"
            />
            <Link to="/courses" className="btn-studio-outline text-xs py-2.5 px-5 shrink-0">
              All 13+ Courses <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCourses.map((course) => (
              <div key={course.id} className="studio-card overflow-hidden flex flex-col group">
                <CardVisualBanner
                  theme={course.image_theme}
                  badge={course.badge || course.category}
                  subtitle={course.format}
                  title={course.title}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-2.5">
                    <span className="inline-flex items-center gap-1 text-[#FF5A1F] font-semibold">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                    <span>{course.level}</span>
                  </div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-[#FF5A1F] transition-colors">
                    {course.title}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-1">
                    {course.description}
                  </p>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-zinc-300 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full truncate">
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
                      className="btn-studio-orange text-xs py-2 px-4 shrink-0"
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

      {/* 6. UPCOMING WEBINARS & WORKSHOPS */}
      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Live Schedule"
              title="Upcoming"
              heavyTitle="Webinars & Workshops"
              className="mb-0"
            />
            <div className="flex gap-2.5">
              <Link to="/webinars" className="btn-studio-outline text-xs py-2.5 px-4">
                Webinars
              </Link>
              <Link to="/workshops" className="btn-studio-orange text-xs py-2.5 px-4">
                Workshops
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((ev) => (
              <div key={ev.id} className="studio-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.08] text-white">
                      {ev.type}
                    </span>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] border border-[#FF5A1F]/30">
                      {ev.status} • {ev.price}
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white mb-2">{ev.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">{ev.description}</p>
                </div>

                <div>
                  <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3.5 space-y-1.5 text-xs text-zinc-300 mb-5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      <span>{ev.date_time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      <span>{ev.speaker_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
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
                    className="btn-studio-orange w-full text-xs py-3"
                  >
                    Register Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ARTICLES & TESTIMONIALS */}
      <section className="py-20 bg-[#0A0A0F] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div>
            <SectionTitle eyebrow="Insights & Guides" title="Latest" heavyTitle="Studio Articles" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDIO_CONFIG.articles.map((art) => (
                <Link key={art.slug} to={art.to} className="studio-card p-6 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                      <span className="text-[#FF5A1F] font-semibold">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-[#FF5A1F] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <span className="mt-5 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#FF5A1F]">
                    Read Guide <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle
              centered
              eyebrow="Verified Feedback"
              title="What Students &"
              heavyTitle="Clients Say"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {testimonials.map((t) => (
                <div key={t.id} className="studio-card p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-0.5 text-[#FF5A1F] mb-3.5">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FF5A1F]" />
                      ))}
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-5">&quot;{t.quote}&quot;</p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FF5A1F] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                      {t.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div>
                      <h5 className="font-heading font-bold text-sm text-white">{t.name}</h5>
                      <p className="text-[11px] text-zinc-400">
                        {t.role} • {t.company_or_college}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ DISCLOSURES */}
      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-4xl">
          <SectionTitle centered eyebrow="Before You Start" title="Frequently Asked" heavyTitle="Questions" />
          <div className="space-y-3">
            {STUDIO_CONFIG.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#0D0D12] border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-heading font-semibold text-base text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF5A1F] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-3 border-t border-white/10 text-sm text-zinc-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. PARTNER / TECHNOLOGY ECOSYSTEM STRIP IMMEDIATELY PRECEDING CLOSING CONTACT HEADLINE */}
      <section className="py-10 bg-[#08080C] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-6">
            Core Technologies &amp; Engineering Ecosystem
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STUDIO_CONFIG.partners.map((p) => (
              <div
                key={p.id}
                data-asset-id={p.id}
                className="bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3.5 text-center"
              >
                <div className="font-heading font-bold text-sm text-white">{p.name}</div>
                <div className="text-[11px] text-zinc-500">{p.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LARGE WHITE-AND-ORANGE CLOSING INVITATION */}
      <section className="studio-hero-canvas py-20 sm:py-28 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 mb-5">
            <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
            {STUDIO_CONFIG.closing.eyebrow}
          </span>
          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.06] mb-6">
            <span className="text-white block">{STUDIO_CONFIG.closing.whiteLine}</span>
            <span className="text-[#FF5A1F] block">{STUDIO_CONFIG.closing.orangeLine}</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg mb-9">
            {STUDIO_CONFIG.closing.subtext}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/contact" className="btn-studio-orange px-7 py-3.5 text-sm">
              Contact Our Team <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link to="/courses" className="btn-studio-outline px-7 py-3.5 text-sm">
              Start Learning
            </Link>
            <Link to="/quote" className="btn-studio-white px-7 py-3.5 text-sm">
              Get a Project Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 11. QUOTE SECTION */}
      <QuoteBlock />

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
