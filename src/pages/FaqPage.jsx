import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, ArrowUpRight } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { useSeo } from '../utils/api';

const FAQS = [
  {
    category: 'Online Training',
    q: 'Are the online training classes live or pre-recorded?',
    a: 'All Coding2Projects cohorts are live interactive classes led by practicing technical mentors. Every live session is also recorded and shared so you can revise anytime.',
  },
  {
    category: 'Online Training',
    q: 'Do I receive a certificate after completing a course?',
    a: 'Yes! Upon completing the practical assignments and real-time capstone project, you receive a verified Coding2Projects Course Completion Certificate along with career & GitHub guidance.',
  },
  {
    category: 'Webinars & Workshops',
    q: 'Can colleges invite Coding2Projects for 1-day, 2-day, or 5-day technical workshops?',
    a: 'Yes. We organize customized college-level workshops (1-day, 2-day, and 5-day programs) in Python, AI/ML, Data Analytics, Cybersecurity, Power BI, IoT, UI/UX, and Full Stack Development.',
  },
  {
    category: 'Final Year Projects',
    q: 'How does Coding2Projects support final-year academic projects?',
    a: 'We position our service strictly as guided academic project development and mentoring. We help you select ideas, design architecture, write and understand frontend/backend/DB code, prepare documentation, deploy, and practice viva explanations so you present your own work confidently.',
  },
  {
    category: 'Final Year Projects',
    q: 'Which degrees and project domains do you support?',
    a: 'We mentor BE/B.Tech, ME/M.Tech, MCA, BCA, and B.Sc students across AI & ML, Deep Learning, Generative AI, Data Science, Python, Java, Web Apps, Mobile Apps, Cloud Computing, IoT, and Cybersecurity.',
  },
  {
    category: 'Freelance Development',
    q: 'What types of websites and mobile apps do you build for startups and businesses?',
    a: 'We develop business websites, portfolios, e-commerce stores, school & college portals, landing pages, admin dashboards, and Android/iOS/Flutter mobile applications with UI/UX Figma prototyping, API/Firebase integration, and cloud hosting.',
  },
  {
    category: 'Pricing & Support',
    q: 'How do I get an exact quote or enroll in an upcoming batch?',
    a: 'Use our Get a Free Quote page or Student Registration page to submit your details. You immediately receive a Reference ID and can continue directly on WhatsApp with our team.',
  },
];

export default function FaqPage() {
  useSeo({
    title: 'Frequently Asked Questions',
    description:
      'Find answers about Coding2Projects online IT courses, live webinars, college workshops, guided final-year project mentoring, and freelance website/mobile app development.',
  });

  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase()) ||
      f.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Frequently Asked Questions"
        breadcrumb="FAQ"
        subtitle="Clear answers on training cohorts, workshops, guided final-year mentoring, and software development."
      />

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-4xl">
          <SectionTitle centered eyebrow="Have Questions?" title="Everything You" heavyTitle="Should Know" />

          <div className="relative mb-8">
            <Search className="w-4 h-4 text-[#FF5A1F] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., certificate, viva, Flutter, workshop)..."
              className="studio-input pl-11 rounded-full"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#0D0D12] border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FF5A1F] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-heading font-bold text-base sm:text-lg text-white">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF5A1F] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/10 pt-3.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-[#0D0D12] border border-[#FF5A1F]/35 text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-heading font-bold text-xl text-white">Still need clarity?</h4>
              <p className="text-sm text-zinc-400">
                Our team is happy to answer your questions over call, email, or WhatsApp.
              </p>
            </div>
            <Link to="/contact" className="btn-studio-orange text-sm shrink-0">
              Contact Us <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
