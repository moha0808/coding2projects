import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  ShoppingBag,
  GraduationCap,
  LayoutDashboard,
  Figma,
  RefreshCw,
  Database,
  CloudUpload,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import QuoteBlock from '../components/QuoteBlock';
import { useSeo } from '../utils/api';

const WEBSITE_TYPES = [
  'Business Websites',
  'Portfolio Websites',
  'E-commerce Websites',
  'Educational Websites',
  'College Websites',
  'School Websites',
  'Landing Pages',
  'Admin Dashboards',
  'Custom Web Applications',
];

const ADDITIONAL_SERVICES = [
  { icon: Figma, title: 'UI/UX Design & Figma Prototyping', desc: 'Clean user flows, wireframes, and interactive Figma design systems.' },
  { icon: RefreshCw, title: 'Website Redesign', desc: 'Modernize outdated sites with mobile responsiveness, speed, and SEO.' },
  { icon: LayoutDashboard, title: 'API & Firebase Integration', desc: 'Connect REST APIs, authentication, payments, and real-time cloud sync.' },
  { icon: Database, title: 'Database Development', desc: 'Structured SQL / MongoDB / Firestore data modeling for scale.' },
  { icon: CloudUpload, title: 'Hosting & Deployment', desc: 'SSL, custom domains, cloud servers, CI/CD, and uptime configuration.' },
  { icon: Globe, title: 'Application Maintenance', desc: 'Ongoing updates, performance monitoring, backups, and security patches.' },
];

export default function WebsiteDevelopmentPage() {
  useSeo({
    title: 'Website Development Services',
    description:
      'Affordable website development by Coding2Projects: Business websites, E-commerce, College & School portals, Landing pages, Admin dashboards, UI/UX Figma design & deployment.',
  });

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Website Development Services"
        breadcrumb="Website Development"
        subtitle="Fast, responsive, SEO-ready websites and custom web applications tailored for startups, colleges, and businesses."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow="Web Engineering"
                title="Websites Built for"
                heavyTitle="Speed, Trust & Conversion"
                subtitle="From startup landing pages to multi-department college portals and custom SaaS admin dashboards."
                className="mb-6"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {WEBSITE_TYPES.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-2.5 text-sm font-medium text-white bg-[#0D0D12] border border-white/10 px-4 py-3 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-[#FF5A1F] shrink-0" strokeWidth={2.5} />
                    <span>{type}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/quote" className="btn-studio-orange text-sm">
                  Request Website Quote <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/projects" className="btn-studio-outline text-sm">
                  View Web Portfolio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ADDITIONAL_SERVICES.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div key={svc.title} className="studio-card p-6">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-base text-white mb-1.5">
                      {svc.title}
                    </h4>
                    <p className="text-sm text-zinc-400">{svc.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: ShoppingBag, title: 'E-Commerce & Payments', desc: 'Catalogs, carts, GST invoices & payment checkout.' },
            { icon: GraduationCap, title: 'School & College Portals', desc: 'Admissions, notices, results, event forms & directories.' },
            { icon: LayoutDashboard, title: 'Custom SaaS Dashboards', desc: 'Role-based admin analytics, CRUD workflows & REST/Firebase APIs.' },
          ].map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="studio-card p-6">
                <Icon className="w-8 h-8 text-[#FF5A1F] mx-auto mb-3" />
                <h4 className="font-heading font-bold text-lg text-white mb-1">{b.title}</h4>
                <p className="text-sm text-zinc-400">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <QuoteBlock defaultService="Website Development" />
    </div>
  );
}
