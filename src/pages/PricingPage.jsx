import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ArrowUpRight } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import QuoteBlock from '../components/QuoteBlock';
import { useSeo } from '../utils/api';

const PRICING_TABS = {
  training: {
    label: 'Online Training & Workshops',
    plans: [
      {
        name: 'Skill Starter',
        sub: 'For Core Languages & Foundations',
        price: '₹3,499',
        period: '/ course',
        featured: false,
        features: [
          { text: 'Python / Java / C & C++ / SQL', ok: true },
          { text: 'Live Interactive Classes + Recordings', ok: true },
          { text: 'Weekly Practical Assignments', ok: true },
          { text: 'Completion Certificate', ok: true },
          { text: '1-on-1 Mock Interview Prep', ok: false },
        ],
        cta: 'Register Now',
        to: '/register',
      },
      {
        name: 'Career Pro Track',
        sub: 'For Full Stack, MERN, Flutter & AI/ML',
        price: '₹8,999',
        period: '/ track',
        featured: true,
        features: [
          { text: '12–16 Weeks Intensive Live Cohort', ok: true },
          { text: 'Real-Time Production Capstone App', ok: true },
          { text: 'Dedicated Doubt-Clearing Sessions', ok: true },
          { text: 'Resume, GitHub & Mock Interviews', ok: true },
          { text: 'Verified Completion Certificate', ok: true },
        ],
        cta: 'Enroll in Pro Track',
        to: '/register',
      },
      {
        name: 'Campus Workshop',
        sub: 'For Colleges & Student Associations',
        price: 'Custom',
        period: '/ 1-5 days',
        featured: false,
        features: [
          { text: '1-Day, 2-Day or 5-Day Hands-On Labs', ok: true },
          { text: 'Python, AI/ML, IoT, Power BI & Web', ok: true },
          { text: 'Custom Department Curriculum', ok: true },
          { text: 'Digital Certificates for All Attendees', ok: true },
          { text: 'Post-Workshop Project Mentorship', ok: true },
        ],
        cta: 'Request Campus Quote',
        to: '/quote',
      },
    ],
  },
  projects: {
    label: 'Final Year Project Mentoring',
    plans: [
      {
        name: 'Guided Starter',
        sub: 'Idea Selection & Architecture',
        price: '₹2,999',
        period: '/ team',
        featured: false,
        features: [
          { text: 'Topic Selection & Feasibility Review', ok: true },
          { text: 'System Architecture & ER Diagram', ok: true },
          { text: 'Starter Codebase Setup', ok: true },
          { text: 'Weekly Mentor Check-ins', ok: true },
          { text: 'Research Paper Draft Support', ok: false },
        ],
        cta: 'Discuss Your Project',
        to: '/final-year-projects',
      },
      {
        name: 'Complete Mentoring',
        sub: 'Full Guided Capstone + Viva Prep',
        price: '₹5,999',
        period: '/ team',
        featured: true,
        features: [
          { text: 'End-to-End Frontend, Backend & DB Guidance', ok: true },
          { text: 'Line-by-Line Code Walkthrough Sessions', ok: true },
          { text: 'Testing & Cloud Deployment Assistance', ok: true },
          { text: 'Documentation & IEEE Paper Formatting', ok: true },
          { text: 'Mock Viva & Presentation Coaching', ok: true },
        ],
        cta: 'Start Guided Mentoring',
        to: '/final-year-projects',
      },
      {
        name: 'Hardware + AI/IoT',
        sub: 'Specialized Deep Learning & IoT',
        price: '₹7,999',
        period: '/ team',
        featured: false,
        features: [
          { text: 'Custom Dataset / Sensor Integration', ok: true },
          { text: 'Model Training & Evaluation Walkthrough', ok: true },
          { text: 'Live Dashboard / Mobile Interface', ok: true },
          { text: 'Full Technical Report & Slides', ok: true },
          { text: 'Dedicated Viva Defense Mentoring', ok: true },
        ],
        cta: 'Book Consultation',
        to: '/final-year-projects',
      },
    ],
  },
  development: {
    label: 'Website & Mobile App Dev',
    plans: [
      {
        name: 'Business Starter Web',
        sub: 'For Portfolios, Startups & Local Biz',
        price: '₹7,999',
        period: 'starting',
        featured: false,
        features: [
          { text: 'Up to 6 Responsive Pages', ok: true },
          { text: 'Modern UI/UX & Mobile Optimization', ok: true },
          { text: 'Contact Form + WhatsApp Integration', ok: true },
          { text: 'Basic On-Page SEO & SSL Setup', ok: true },
          { text: 'Custom Admin Dashboard', ok: false },
        ],
        cta: 'Order Website',
        to: '/quote',
      },
      {
        name: 'Growth Web / E-Commerce',
        sub: 'Full Stack Portal, College or Store',
        price: '₹18,999',
        period: 'starting',
        featured: true,
        features: [
          { text: 'Custom React / Node / Database Stack', ok: true },
          { text: 'Admin Dashboard & Role Authentication', ok: true },
          { text: 'Payment / API / Firebase Integration', ok: true },
          { text: 'SEO Sitemap, Speed & Analytics', ok: true },
          { text: '30 Days Post-Launch Support', ok: true },
        ],
        cta: 'Get Growth Quote',
        to: '/quote',
      },
      {
        name: 'Flutter Mobile App',
        sub: 'Android & iOS Cross-Platform App',
        price: '₹29,999',
        period: 'starting',
        featured: false,
        features: [
          { text: 'Figma Prototype + Flutter Android/iOS', ok: true },
          { text: 'Firebase / REST API Integration', ok: true },
          { text: 'Push Notifications & Auth', ok: true },
          { text: 'Admin Web Panel Included', ok: true },
          { text: 'Play Store / App Store Launch Prep', ok: true },
        ],
        cta: 'Start App Project',
        to: '/quote',
      },
    ],
  },
};

export default function PricingPage() {
  useSeo({
    title: 'Pricing Plans',
    description:
      'Transparent, student-friendly and startup-ready pricing for Coding2Projects Online Training, Final Year Project Mentoring, and Website & Mobile App Development.',
  });

  const [activeTab, setActiveTab] = useState('training');
  const current = PRICING_TABS[activeTab];

  return (
    <div>
      <PageHeader
        title="Pricing Plans"
        breadcrumb="Pricing"
        subtitle="Affordable, transparent pricing designed for students, institutions, startups, and small businesses."
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Flexible Tiers"
            title="Choose a Plan That Fits Your Goals"
          />

          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {Object.entries(PRICING_TABS).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                  activeTab === key
                    ? 'bg-[#072756] text-white shadow-sm'
                    : 'bg-[#F7F9FC] text-slate-700 hover:bg-[#EFF6FF] hover:text-[#008CFF]'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {current.plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  plan.featured
                    ? 'aeline-dark-surface text-white border border-slate-800 shadow-aeline-lg md:col-span-2 lg:col-span-1 lg:-my-2'
                    : 'bg-[#F7F9FC] border border-slate-200/90 text-[#070D19]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4
                      className={`font-heading font-bold text-xl ${
                        plan.featured ? 'text-white' : 'text-[#070D19]'
                      }`}
                    >
                      {plan.name}
                    </h4>
                    {plan.featured && (
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#008CFF] text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className={`text-xs mb-6 ${plan.featured ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.sub}
                  </p>

                  <div className="mb-7 pb-6 border-b border-current/10 flex items-baseline gap-1.5">
                    <span
                      className={`font-heading font-extrabold text-4xl ${
                        plan.featured ? 'text-white' : 'text-[#070D19]'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.featured ? 'text-slate-300' : 'text-slate-500'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat.text} className="flex items-center gap-3 text-sm">
                        {feat.ok ? (
                          <Check className="w-4 h-4 text-[#008CFF] shrink-0" strokeWidth={2.5} />
                        ) : (
                          <X className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span
                          className={
                            feat.ok
                              ? plan.featured
                                ? 'text-slate-100'
                                : 'text-[#070D19]'
                              : 'text-slate-400 line-through'
                          }
                        >
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={plan.to}
                  className={plan.featured ? 'btn-aeline-accent w-full text-sm' : 'btn-aeline-primary w-full text-sm'}
                >
                  {plan.cta} <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBlock />
    </div>
  );
}
