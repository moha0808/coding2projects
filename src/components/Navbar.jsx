import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  BookOpen,
  Calendar,
  FolderKanban,
} from 'lucide-react';
import { BrandLogo } from './StartupUI';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { apiGet } from '../utils/api';

const SERVICE_LINKS = STUDIO_CONFIG.sixServices.map((s) => ({
  label: s.title,
  to: s.to,
  desc: s.summary,
}));

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ courses: [], events: [], projects: [] });
  const [searching, setSearching] = useState(false);

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults({ courses: [], events: [], projects: [] });
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const [c, e, p] = await Promise.all([
          apiGet(`/courses?search=${encodeURIComponent(q)}`),
          apiGet(`/events?search=${encodeURIComponent(q)}`),
          apiGet(`/projects?search=${encodeURIComponent(q)}`),
        ]);
        setSearchResults({
          courses: (c.courses || []).slice(0, 4),
          events: (e.events || []).slice(0, 3),
          projects: (p.projects || []).slice(0, 3),
        });
      } catch {
        setSearchResults({ courses: [], events: [], projects: [] });
      } finally {
        setSearching(false);
      }
    }, 240);
    return () => clearTimeout(timer);
  }, [searchQuery, searchOpen]);

  if (isAdminRoute) {
    return null;
  }

  const navLinkClass = ({ isActive }) =>
    `text-xs xl:text-sm font-medium transition-colors px-3 py-1.5 rounded-full ${
      isActive
        ? 'text-[#FF5A1F] bg-white/[0.06] font-semibold'
        : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060608]/92 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-[#060608]/60 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-[72px] gap-3">
            <BrandLogo />

            {/* Slim Central Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>

              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((v) => !v)}
                  className="text-xs xl:text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1"
                >
                  Services
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="bg-[#0D0D12] rounded-2xl shadow-2xl border border-white/15 p-2 space-y-0.5">
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group"
                        >
                          <div className="text-sm font-semibold text-white group-hover:text-[#FF5A1F]">
                            {item.label}
                          </div>
                          <div className="text-xs text-zinc-400">{item.desc}</div>
                        </Link>
                      ))}
                      <Link
                        to="/courses"
                        className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#FF5A1F] hover:bg-white/[0.04]"
                      >
                        Browse All 13+ Courses →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/courses" className={navLinkClass}>
                Courses
              </NavLink>
              <NavLink to="/projects" className={navLinkClass}>
                Work
              </NavLink>
              <NavLink to="/pricing" className={navLinkClass}>
                Pricing
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="p-2.5 rounded-full text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
              <Link
                to="/register"
                className="hidden xl:inline-flex text-xs font-semibold text-zinc-200 hover:text-white border border-white/20 hover:border-[#FF5A1F]/70 py-2 px-4 rounded-full transition-colors"
              >
                Register
              </Link>
              <Link
                to="/quote"
                className="btn-studio-orange text-xs py-2 px-4 xl:px-5 whitespace-nowrap"
              >
                Get a Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 rounded-full text-zinc-200 hover:bg-white/10"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="p-2 rounded-full border border-white/20 text-white"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0A0A0F] border-t border-white/10 max-h-[calc(100dvh-64px)] overflow-y-auto pb-6">
            <div className="px-4 py-5 space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses (13+)', to: '/courses' },
                { label: 'Work / Portfolio', to: '/projects' },
                { label: 'Pricing', to: '/pricing' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Student Registration', to: '/register' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.06] hover:text-[#FF5A1F] rounded-xl"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-3 pb-1 px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                Services
              </div>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block pl-6 pr-3.5 py-2 text-sm text-zinc-400 hover:bg-white/[0.05] hover:text-white rounded-xl"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-4 flex flex-col gap-2.5">
                <Link to="/courses" className="btn-studio-outline text-sm w-full">
                  Explore Courses
                </Link>
                <Link to="/quote" className="btn-studio-orange text-sm w-full">
                  Get a Free Quote <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-12 sm:pt-24 px-4">
          <div className="w-full max-w-2xl bg-[#0D0D12] rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 overflow-hidden max-h-[88dvh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="font-heading font-bold text-white">
                Search Courses, Events &amp; Projects
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
                className="p-2 rounded-full bg-white/10 hover:bg-[#FF5A1F] text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="flex gap-2">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Python, MERN, Flutter, GenAI, Power BI..."
                  className="studio-input flex-1"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
                  }}
                  aria-label="Submit search"
                  className="btn-studio-orange px-5"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {searching && <p className="text-sm text-zinc-400 mt-4">Searching...</p>}

              {!searching && searchQuery.trim() && (
                <div className="mt-5 space-y-4">
                  {searchResults.courses.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-2">
                        Courses
                      </h4>
                      <div className="space-y-1">
                        {searchResults.courses.map((c) => (
                          <Link
                            key={c.id}
                            to={`/courses?search=${encodeURIComponent(c.title)}`}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.06]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-white">
                              <BookOpen className="w-4 h-4 text-[#FF5A1F]" />
                              {c.title}
                            </span>
                            <span className="text-xs text-zinc-400">{c.duration}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.events.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-2">
                        Webinars &amp; Workshops
                      </h4>
                      <div className="space-y-1">
                        {searchResults.events.map((e) => (
                          <Link
                            key={e.id}
                            to={e.type === 'webinar' ? '/webinars' : '/workshops'}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.06]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-white">
                              <Calendar className="w-4 h-4 text-[#FF5A1F]" />
                              {e.title}
                            </span>
                            <span className="text-xs text-zinc-400 uppercase">{e.type}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.projects.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-2">
                        Projects
                      </h4>
                      <div className="space-y-1">
                        {searchResults.projects.map((p) => (
                          <Link
                            key={p.id}
                            to="/projects"
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.06]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-white">
                              <FolderKanban className="w-4 h-4 text-[#FF5A1F]" />
                              {p.title}
                            </span>
                            <span className="text-xs text-zinc-400">{p.category}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.courses.length === 0 &&
                    searchResults.events.length === 0 &&
                    searchResults.projects.length === 0 && (
                      <p className="text-sm text-zinc-400">
                        No matches found for &quot;{searchQuery}&quot;.
                      </p>
                    )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
