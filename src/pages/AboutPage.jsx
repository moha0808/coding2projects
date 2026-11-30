import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Users, Target, Lightbulb, ArrowUpRight, GraduationCap, Briefcase } from 'lucide-react';
import { PageHeader, SectionTitle, AnimatedCounter } from '../components/StartupUI';
import { AboutShowcaseVisual } from '../components/TechVisuals';
import { useSite } from '../context/SiteContext';
import { useSeo } from '../utils/api';

const TARGET_AUDIENCE = [
  'College Students',
  'Final Year BE / B.Tech Students',
  'ME / M.Tech Students',
  'MCA / BCA / B.Sc Students',
  'Freshers and Job Seekers',
  'Startups and Small Businesses',
  'Freelancers and Entrepreneurs',
];

export default function AboutPage() {
  useSeo({
    title: 'About Us',
    description:
      'Learn about Coding2Projects — Technology Made Simple. Empowering students, colleges, startups, and businesses through IT training, workshops, guided academic mentoring, and software engineering.',
  });

  const { stats } = useSite();

  return (
    <div>
      <PageHeader
        title="About Coding2Projects"
        breadcrumb="About Us"
        subtitle="Technology Made Simple — Practical IT Training, Guided Academic Mentoring & Affordable Software Development."
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <SectionTitle
                eyebrow="Who We Are"
                title="Transforming Ideas Into Real-World Technology"
                subtitle="Coding2Projects is an EdTech, IT Training, and Software Solutions company dedicated to making modern technology simple, practical, and accessible."
                className="mb-6"
              />
              <p className="text-slate-600 leading-relaxed mb-7">
                We combine live technical mentorship with real engineering delivery—helping
                learners master in-demand skills, assisting final-year students in building and
                understanding their own capstone projects, and delivering websites and mobile apps
                for startups and small businesses.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-[#F7F9FC] border border-slate-200/80 p-5 rounded-2xl">
                  <Target className="w-6 h-6 text-[#008CFF] mb-2.5" />
                  <h4 className="font-heading font-bold text-lg text-[#070D19] mb-1">Our Mission</h4>
                  <p className="text-sm text-slate-600">
                    Make industry-grade technical education and software engineering accessible and
                    understandable for every student and founder.
                  </p>
                </div>
                <div className="bg-[#F7F9FC] border border-slate-200/80 p-5 rounded-2xl">
                  <Lightbulb className="w-6 h-6 text-[#008CFF] mb-2.5" />
                  <h4 className="font-heading font-bold text-lg text-[#070D19] mb-1">Our Approach</h4>
                  <p className="text-sm text-slate-600">
                    Learn by building real software—supported by structured architecture, code
                    walkthroughs, and personalized mentorship.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/courses" className="btn-aeline-primary text-sm">
                  Explore Courses <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/quote" className="btn-aeline-outline text-sm">
                  Work With Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AboutShowcaseVisual />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#070D19] text-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {[
              { label: 'Students Trained', val: stats.students_trained },
              { label: 'Technical Sessions', val: stats.technical_sessions },
              { label: 'Projects Delivered', val: stats.projects_delivered },
              { label: 'Technology Courses', val: stats.technology_courses },
            ].map((s) => (
              <div key={s.label} className="p-6 bg-white/[0.04] rounded-2xl border border-white/10">
                <div className="font-heading font-extrabold text-3xl md:text-4xl text-[#008CFF] mb-1">
                  <AnimatedCounter target={s.val} />
                </div>
                <p className="text-sm text-slate-300 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Who We Serve"
            title="Tailored Programs for Learners, Colleges & Businesses"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aeline-card p-8">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#070D19]">
                  Students, Graduates &amp; Job Seekers
                </h3>
              </div>
              <ul className="space-y-3">
                {TARGET_AUDIENCE.slice(0, 5).map((aud) => (
                  <li key={aud} className="flex items-center gap-2.5 text-[#070D19] font-medium text-sm">
                    <Check className="w-4 h-4 text-[#008CFF]" strokeWidth={2.5} />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="aeline-card p-8">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#072756] text-white flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#070D19]">
                  Startups, Businesses &amp; Institutions
                </h3>
              </div>
              <ul className="space-y-3 mb-6">
                {TARGET_AUDIENCE.slice(5).map((aud) => (
                  <li key={aud} className="flex items-center gap-2.5 text-[#070D19] font-medium text-sm">
                    <Check className="w-4 h-4 text-[#008CFF]" strokeWidth={2.5} />
                    <span>{aud}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-[#070D19] font-medium text-sm">
                  <Check className="w-4 h-4 text-[#008CFF]" strokeWidth={2.5} />
                  <span>Engineering &amp; Degree Colleges (Workshops &amp; FDP)</span>
                </li>
              </ul>
              <Link to="/contact" className="btn-aeline-primary text-xs py-2.5 px-5">
                <Users className="w-4 h-4" /> Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
