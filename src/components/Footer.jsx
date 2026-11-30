import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  ArrowUp,
  Linkedin,
  Github,
  Instagram,
  Youtube,
  MessageCircle,
  CheckCircle2,
  Shield,
  ArrowUpRight,
} from 'lucide-react';
import { BrandLogo } from './StartupUI';
import { useSite } from '../context/SiteContext';
import { apiPost, buildWhatsAppUrl } from '../utils/api';

export default function Footer() {
  const { settings } = useSite();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await apiPost('/newsletter', { email });
      setStatus({ type: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hello Coding2Projects Team! I would like to know more about your courses, workshops, final year projects, or development services.'
  );

  return (
    <>
      <footer className="bg-[#070D19] text-slate-300 border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-white/10">
            {/* Brand + Newsletter */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-5">
              <BrandLogo onDark size="lg" />
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Coding2Projects — Technology Made Simple. Empowering students, colleges, startups,
                and businesses with practical IT training, technical workshops, guided final-year
                projects, and custom software solutions.
              </p>

              <form onSubmit={handleNewsletter} className="space-y-2 max-w-sm">
                <div className="flex items-center bg-white/5 border border-white/15 rounded-full p-1">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Subscribe for updates..."
                    className="flex-1 min-w-0 bg-transparent px-3.5 sm:px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#008CFF] hover:bg-[#006FD6] text-white text-xs font-semibold px-3.5 sm:px-4 py-2.5 rounded-full transition-colors disabled:opacity-70 shrink-0"
                  >
                    {submitting ? '...' : 'Subscribe'}
                  </button>
                </div>
                {status.message && (
                  <p
                    className={`text-xs font-medium flex items-center gap-1.5 ${
                      status.type === 'success' ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {status.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {status.message}
                  </p>
                )}
              </form>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Our Portfolio', to: '/projects' },
                  { label: 'Pricing Plans', to: '/pricing' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-slate-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Training Services */}
            <div className="lg:col-span-3">
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Training &amp; Academic
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Online Training', to: '/online-training' },
                  { label: 'All Courses (13+)', to: '/courses' },
                  { label: 'Technical Webinars', to: '/webinars' },
                  { label: 'Technical Workshops', to: '/workshops' },
                  { label: 'Final Year Projects', to: '/final-year-projects' },
                  { label: 'Student Registration', to: '/register' },
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-slate-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Development & Contact */}
            <div className="lg:col-span-3">
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Development &amp; Contact
              </h4>
              <ul className="space-y-2.5 text-sm mb-5">
                <li>
                  <Link
                    to="/website-development"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/mobile-app-development"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/quote"
                    className="text-[#38BDF8] hover:text-white font-semibold inline-flex items-center gap-1"
                  >
                    Get a Free Quote <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>

              <div className="space-y-2 text-xs text-slate-400">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#008CFF] shrink-0 mt-0.5" />
                  <span>{settings.office_address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#008CFF] shrink-0" />
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-white">
                    {settings.contact_email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#008CFF] shrink-0" />
                  <a href={`tel:${settings.contact_phone}`} className="hover:text-white">
                    {settings.contact_phone}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} <strong className="text-white">Coding2Projects</strong>.
              All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-white"
              >
                <Shield className="w-3.5 h-3.5" /> Admin
              </Link>
              <div className="flex items-center gap-2">
                {[
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                  { icon: Github, label: 'GitHub', href: 'https://github.com' },
                  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                ].map((soc) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={soc.label}
                      className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#008CFF] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Quick Chat */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Back to Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to Top"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-[#072756] hover:bg-[#008CFF] text-white flex items-center justify-center shadow-lg transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
