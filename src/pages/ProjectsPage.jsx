import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ExternalLink, CheckCircle2, ArrowRight, FolderKanban } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { CardVisualBanner } from '../components/TechVisuals';
import { apiGet, useSeo } from '../utils/api';

const CATEGORIES = ['All', 'Web Application', 'Mobile App', 'AI & ML', 'E-Commerce', 'IoT & Cloud', 'Admin Dashboard'];

export default function ProjectsPage() {
  useSeo({
    title: 'Our Projects & Portfolio',
    description:
      'Explore Coding2Projects portfolio across Web Applications, Flutter Mobile Apps, E-Commerce stores, Admin Dashboards, AI/ML models, and IoT solutions.',
  });

  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (search.trim()) params.set('search', search.trim());
    apiGet(`/projects?${params.toString()}`)
      .then((d) => setProjects(d.projects || []))
      .catch(() => setProjects([]));
  }, [category, search]);

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Our Projects & Portfolio"
        breadcrumb="Portfolio"
        subtitle="Real-world web applications, mobile apps, dashboards, and guided capstone deployments built with clean engineering."
      />

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle eyebrow="Portfolio Showcase" title="Delivering Reliable" heavyTitle="Tech Across Domains" />

          <div className="bg-[#0D0D12] border border-white/10 p-4 rounded-2xl mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                    category === cat
                      ? 'bg-[#FF5A1F] text-white'
                      : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#FF5A1F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search React, Flutter, AI..."
                className="studio-input pl-10 rounded-full h-11"
              />
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="studio-card p-12 text-center">
              <FolderKanban className="w-10 h-10 text-[#FF5A1F] mx-auto mb-3" />
              <h4 className="font-heading font-bold text-xl text-white mb-2">
                No Matching Projects
              </h4>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
                className="btn-studio-orange text-xs"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {projects.map((p) => (
                <div key={p.id} className="studio-card overflow-hidden flex flex-col">
                  <CardVisualBanner
                    theme={p.image_theme}
                    badge={p.category}
                    subtitle={p.client_or_domain}
                    title={p.title}
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading font-bold text-xl text-white mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {(p.tech_stack || []).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-semibold px-2.5 py-1 bg-white/[0.04] border border-white/10 text-zinc-300 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        className="text-xs font-semibold text-[#FF5A1F] hover:text-white inline-flex items-center gap-1"
                      >
                        Case Study &amp; Stack <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <Link to="/quote" className="text-xs font-semibold text-white hover:text-[#FF5A1F]">
                        Build Similar →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-xl bg-[#0D0D12] rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 overflow-hidden max-h-[92dvh] flex flex-col">
            <div className="bg-[#09090D] border-b border-white/10 text-white p-5 sm:p-6 flex items-start justify-between shrink-0">
              <div>
                <span className="text-xs font-semibold uppercase text-[#FF5A1F]">
                  {activeProject.category} • {activeProject.client_or_domain}
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="text-zinc-400 hover:text-white font-bold px-2"
              >
                ✕
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <p className="text-sm text-zinc-300 leading-relaxed">{activeProject.description}</p>
              {activeProject.outcomes && (
                <div className="bg-white/[0.04] border border-white/10 p-4 rounded-2xl flex items-start gap-2.5 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block">Delivered Impact</strong>
                    <span className="text-zinc-400">{activeProject.outcomes}</span>
                  </div>
                </div>
              )}
              <div>
                <h5 className="text-xs font-bold uppercase text-white mb-2">Technology Stack</h5>
                <div className="flex flex-wrap gap-2">
                  {(activeProject.tech_stack || []).map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-3 py-1 bg-white/[0.04] border border-white/15 text-zinc-200 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 text-sm font-semibold text-zinc-400 hover:text-white"
                >
                  Close
                </button>
                <Link
                  to="/quote"
                  onClick={() => setActiveProject(null)}
                  className="btn-studio-orange text-xs py-2.5 px-5"
                >
                  Request Similar Solution <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
