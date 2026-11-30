import React from 'react';
import { Globe, Smartphone, GraduationCap, Wrench } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import QuoteBlock from '../components/QuoteBlock';
import { useSeo } from '../utils/api';

export default function QuotePage() {
  useSeo({
    title: 'Get a Free Quote',
    description:
      'Request a custom project quote from Coding2Projects for Website Development, Mobile App Development, UI/UX Design, Campus Workshops, or Final Year Project Mentoring.',
  });

  return (
    <div>
      <PageHeader
        title="Get a Free Project Quote"
        breadcrumb="Get a Quote"
        subtitle="Tell us what you want to build—receive a structured architecture proposal, timeline, and transparent quote within 24 hours."
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="What Can We Scope?"
            title="Custom Proposals Across Four Core Tracks"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Globe, title: 'Websites & Portals', desc: 'Business sites, E-commerce, College portals & Dashboards.' },
              { icon: Smartphone, title: 'Mobile Applications', desc: 'Flutter, Android & iOS apps with Firebase & REST APIs.' },
              { icon: GraduationCap, title: 'Final Year Mentoring', desc: 'Guided academic capstone development & viva coaching.' },
              { icon: Wrench, title: 'College Workshops', desc: 'Customized 1, 2, or 5-day hands-on campus programs.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="aeline-card p-6">
                  <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-[#070D19] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteBlock />
    </div>
  );
}
