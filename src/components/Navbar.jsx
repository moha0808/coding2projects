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
import { apiGet } from '../utils/api';

const SERVICE_LINKS = [
  { label: 'Online Training', to: '/online-training', desc: '13 live industry-ready courses' },
  { label: 'All Courses', to: '/courses', desc: 'Browse & filter full catalog' },
  { label: 'Webinars', to: '/webinars', desc: 'Expert sessions & certificates' },
  { label: 'Technical Workshops', to: '/workshops', desc: '1, 2 & 5-day college programs' },
  { label: 'Final Year Projects', to: '/final-year-projects', desc: 'Guided academic mentoring' },
  { label: 'Website Development', to: '/website-development', desc: 'Business, e-commerce & portals' },
  { label: 'Mobile App Development', to: '/mobile-app-development', desc: 'Flutter, Android & iOS apps' },
];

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
  const isHomeHero = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    `text-sm font-medium transition-colors px-3 py-1.5 rounded-full ${
      isHomeHero
        ? isActive
          ? 'text-white font-semibold bg-white/10'
          : 'text-slate-300 hover:text-white hover:bg-white/10'
        : isActive
          ? 'text-[#008CFF] bg-[#EFF6FF] font-semibold'
          : 'text-slate-700 hover:text-[#070D19] hover:bg-slate-100/80'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isHomeHero
            ? 'bg-[#121624]/80 backdrop-blur-md border-b border-white/10'
            : 'bg-white/95 backdrop-blur-lg border-b border-slate-200/80 shadow-sm'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-[76px] gap-3">
            <BrandLogo onDark={isHomeHero} />

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={`text-sm font-medium px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1 ${
                    isHomeHero
                      ? 'text-slate-300 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-[#070D19] hover:bg-slate-100/80'
                  }`}
                >
                  Services
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="bg-white rounded-2xl shadow-aeline-lg border border-slate-200/80 p-2 space-y-0.5">
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block px-3.5 py-2.5 rounded-xl hover:bg-[#EFF6FF] transition-colors group"
                        >
                          <div className="text-sm font-semibold text-[#070D19] group-hover:text-[#008CFF]">
                            {item.label}
                          </div>
                          <div className="text-xs text-slate-500">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/courses" className={navLinkClass}>
                Courses
              </NavLink>
              <NavLink to="/projects" className={navLinkClass}>
                Projects
              </NavLink>
              <NavLink to="/pricing" className={navLinkClass}>
                Pricing
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className={`p-2.5 rounded-full transition-colors ${
                  isHomeHero
                    ? 'text-slate-300 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-[#008CFF] hover:bg-[#EFF6FF]'
                }`}
              >
                <Search className="w-4 h-4" />
              </button>
              <Link
                to="/courses"
                className={`hidden xl:inline-flex text-xs font-semibold py-2.5 px-4 rounded-full border transition-all ${
                  isHomeHero
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-slate-200 text-[#070D19] hover:border-[#008CFF]/40 hover:bg-[#F7F9FC]'
                }`}
              >
                Explore Courses
              </Link>
              <Link
                to="/quote"
                className={`inline-flex items-center gap-1.5 text-xs font-semibold py-2.5 px-4 xl:px-5 rounded-full transition-all whitespace-nowrap ${
                  isHomeHero
                    ? 'bg-white text-[#070D19] hover:bg-[#38BDF8] hover:text-white shadow-sm'
                    : 'bg-[#072756] hover:bg-[#008CFF] text-white shadow-sm'
                }`}
              >
                Get a Free Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className={`p-2 rounded-full ${
                  isHomeHero ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle Menu"
                className={`p-2 rounded-full border ${
                  isHomeHero ? 'border-white/25 text-white' : 'border-slate-200 text-[#070D19]'
                }`}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-aeline-lg max-h-[calc(100dvh-64px)] overflow-y-auto pb-6">
            <div className="px-4 py-5 space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses', to: '/courses' },
                { label: 'Projects / Portfolio', to: '/projects' },
                { label: 'Pricing', to: '/pricing' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Student Registration', to: '/register' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-3.5 py-2.5 text-sm font-semibold text-[#070D19] hover:bg-[#EFF6FF] hover:text-[#008CFF] rounded-xl"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-3 pb-1 px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#008CFF]">
                Services
              </div>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block pl-6 pr-3.5 py-2 text-sm text-slate-600 hover:bg-[#EFF6FF] hover:text-[#008CFF] rounded-xl"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-4 flex flex-col gap-2.5">
                <Link to="/courses" className="btn-aeline-outline text-sm w-full">
                  Explore Courses
                </Link>
                <Link to="/quote" className="btn-aeline-primary text-sm w-full">
                  Get a Free Quote <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#070D19]/75 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-24 px-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[88dvh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <span className="font-heading font-bold text-[#070D19]">
                Search Courses, Events &amp; Projects
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Python, MERN, Flutter, GenAI, Power BI..."
                  className="aeline-input flex-1"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
                  }}
                  className="btn-aeline-accent px-5"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              {searching && <p className="text-sm text-slate-500 mt-4">Searching...</p>}

              {!searching && searchQuery.trim() && (
                <div className="mt-5 space-y-4 max-h-80 overflow-y-auto">
                  {searchResults.courses.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#008CFF] mb-2">
                        Courses
                      </h4>
                      <div className="space-y-1">
                        {searchResults.courses.map((c) => (
                          <Link
                            key={c.id}
                            to={`/courses?search=${encodeURIComponent(c.title)}`}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F7F9FC]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-[#070D19]">
                              <BookOpen className="w-4 h-4 text-[#008CFF]" />
                              {c.title}
                            </span>
                            <span className="text-xs text-slate-500">{c.duration}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.events.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#008CFF] mb-2">
                        Webinars &amp; Workshops
                      </h4>
                      <div className="space-y-1">
                        {searchResults.events.map((e) => (
                          <Link
                            key={e.id}
                            to={e.type === 'webinar' ? '/webinars' : '/workshops'}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F7F9FC]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-[#070D19]">
                              <Calendar className="w-4 h-4 text-[#008CFF]" />
                              {e.title}
                            </span>
                            <span className="text-xs text-slate-500 uppercase">{e.type}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.projects.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#008CFF] mb-2">
                        Projects
                      </h4>
                      <div className="space-y-1">
                        {searchResults.projects.map((p) => (
                          <Link
                            key={p.id}
                            to="/projects"
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F7F9FC]"
                          >
                            <span className="flex items-center gap-2 font-semibold text-sm text-[#070D19]">
                              <FolderKanban className="w-4 h-4 text-[#008CFF]" />
                              {p.title}
                            </span>
                            <span className="text-xs text-slate-500">{p.category}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.courses.length === 0 &&
                    searchResults.events.length === 0 &&
                    searchResults.projects.length === 0 && (
                      <p className="text-sm text-slate-500">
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
