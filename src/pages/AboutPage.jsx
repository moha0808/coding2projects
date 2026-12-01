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
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="About Coding2Projects"
        breadcrumb="About Us"
        subtitle="Technology Made Simple — Practical IT Training, Guided Academic Mentoring & Affordable Software Development."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <SectionTitle
                eyebrow="Who We Are"
                title="Transforming Ideas Into"
                heavyTitle="Real-World Technology"
                subtitle="Coding2Projects is an EdTech, IT Training, and Software Solutions studio dedicated to making modern technology simple, practical, and accessible."
                className="mb-6"
              />
              <p className="text-zinc-400 leading-relaxed mb-7">
                We combine live technical mentorship with real engineering delivery—helping
                learners master in-demand skills, assisting final-year students in building and
                understanding their own capstone projects, and delivering websites and mobile apps
                for startups and small businesses.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="studio-card p-5">
                  <Target className="w-6 h-6 text-[#FF5A1F] mb-2.5" />
                  <h4 className="font-heading font-bold text-lg text-white mb-1">Our Mission</h4>
                  <p className="text-sm text-zinc-400">
                    Make industry-grade technical education and software engineering accessible and
                    understandable for every student and founder.
                  </p>
                </div>
                <div className="studio-card p-5">
                  <Lightbulb className="w-6 h-6 text-[#8B5CF6] mb-2.5" />
                  <h4 className="font-heading font-bold text-lg text-white mb-1">Our Approach</h4>
                  <p className="text-sm text-zinc-400">
                    Learn by building real software—supported by structured architecture, code
                    walkthroughs, and personalized mentorship.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/courses" className="btn-studio-orange text-sm">
                  Explore Courses <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/quote" className="btn-studio-outline text-sm">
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

      <section className="py-16 bg-[#0A0A0F] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {[
              { label: 'Students Trained', val: stats.students_trained },
              { label: 'Technical Sessions', val: stats.technical_sessions },
              { label: 'Projects Delivered', val: stats.projects_delivered },
              { label: 'Technology Courses', val: stats.technology_courses },
            ].map((s) => (
              <div key={s.label} className="studio-card p-6">
                <div className="font-heading font-extrabold text-3xl md:text-4xl text-[#FF5A1F] mb-1">
                  <AnimatedCounter target={s.val} />
                </div>
                <p className="text-sm text-zinc-400 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#060608]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Who We Serve"
            title="Tailored Programs for"
            heavyTitle="Learners, Colleges & Businesses"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="studio-card p-8">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white">
                  Students, Graduates &amp; Job Seekers
                </h3>
              </div>
              <ul className="space-y-3">
                {TARGET_AUDIENCE.slice(0, 5).map((aud) => (
                  <li key={aud} className="flex items-center gap-2.5 text-zinc-200 font-medium text-sm">
                    <Check className="w-4 h-4 text-[#FF5A1F]" strokeWidth={2.5} />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="studio-card p-8">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white">
                  Startups, Businesses &amp; Institutions
                </h3>
              </div>
              <ul className="space-y-3 mb-6">
                {TARGET_AUDIENCE.slice(5).map((aud) => (
                  <li key={aud} className="flex items-center gap-2.5 text-zinc-200 font-medium text-sm">
                    <Check className="w-4 h-4 text-[#FF5A1F]" strokeWidth={2.5} />
                    <span>{aud}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-zinc-200 font-medium text-sm">
                  <Check className="w-4 h-4 text-[#FF5A1F]" strokeWidth={2.5} />
                  <span>Engineering &amp; Degree Colleges (Workshops &amp; FDP)</span>
                </li>
              </ul>
              <Link to="/contact" className="btn-studio-orange text-xs py-2.5 px-5">
                <Users className="w-4 h-4" /> Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
