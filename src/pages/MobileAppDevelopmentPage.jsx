import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Layers, Flame, ShieldCheck, Wrench, Check, ArrowUpRight } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import QuoteBlock from '../components/QuoteBlock';
import { useSeo } from '../utils/api';

const MOBILE_APP_TYPES = [
  'Android Applications',
  'iOS Applications',
  'Flutter Applications',
  'E-commerce Apps',
  'Education Apps',
  'Booking Applications',
  'Business Applications',
  'Custom Mobile Applications',
];

const CAPABILITIES = [
  { icon: Layers, title: 'Single Codebase with Flutter', desc: 'Ship high-performance Android & iOS apps faster and more affordably using Flutter.' },
  { icon: Flame, title: 'Firebase & Cloud Backend', desc: 'Real-time Firestore sync, push notifications, OTP/Google login, and cloud storage.' },
  { icon: ShieldCheck, title: 'API Integration & Security', desc: 'Seamless integration with REST APIs, payment gateways, maps, and role-based access.' },
  { icon: Wrench, title: 'Store Launch & Maintenance', desc: 'Play Store & App Store build prep, crash monitoring, and feature updates.' },
];

export default function MobileAppDevelopmentPage() {
  useSeo({
    title: 'Mobile App Development',
    description:
      'Affordable Android, iOS & Flutter Mobile App Development by Coding2Projects: E-commerce, Education, Booking, Business & Custom mobile apps with UI/UX & Firebase.',
  });

  return (
    <div>
      <PageHeader
        title="Mobile App Development"
        breadcrumb="Mobile App Development"
        subtitle="Cross-platform Flutter, Android, and iOS applications engineered for smooth UX and reliable business growth."
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow="Mobile Engineering"
                title="Turn Your App Concept Into a Pocket-Sized Product"
                subtitle="We design Figma prototypes, build responsive Flutter/native UIs, wire up backend APIs, and support your store deployment."
                className="mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {MOBILE_APP_TYPES.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#070D19] bg-[#F7F9FC] border border-slate-200/80 px-4 py-3 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-[#008CFF] shrink-0" strokeWidth={2.5} />
                    <span>{type}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/quote" className="btn-aeline-primary text-sm">
                  Get App Estimate <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/projects" className="btn-aeline-outline text-sm">
                  See Mobile Case Studies
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="aeline-card p-6">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-base text-[#070D19] mb-1.5">
                      {cap.title}
                    </h4>
                    <p className="text-sm text-slate-600">{cap.desc}</p>
                  </div>
                );
              })}

              <div className="sm:col-span-2 aeline-dark-surface text-white p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#008CFF] text-white flex items-center justify-center shrink-0">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-white">
                    UI/UX Figma Prototype Included Before Coding
                  </h4>
                  <p className="text-xs text-slate-300">
                    Review every screen flow interactively before development begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock defaultService="Mobile App Development (Android / iOS / Flutter)" />
    </div>
  );
}
