import React, { useState } from 'react';
import { PhoneCall, Reply, Clock, CheckCircle2, MessageCircle, AlertCircle, ArrowUpRight } from 'lucide-react';
import { SectionTitle } from './StartupUI';
import { useSite } from '../context/SiteContext';
import { apiPost } from '../utils/api';

const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development (Android / iOS / Flutter)',
  'UI/UX Design & Figma Prototyping',
  'Final Year Project Mentoring',
  'Online Training / Course Enrollment',
  'College Technical Workshop',
  'Custom Software / API Integration',
];

export default function QuoteBlock({ defaultService = 'Website Development' }) {
  const { settings } = useSite();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college_or_company: '',
    service: defaultService,
    budget: '₹5,000 – ₹15,000',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiPost('/submissions', {
        type: 'quote',
        name: form.name,
        email: form.email,
        phone: form.phone,
        college_or_company: form.college_or_company,
        subject: `Quote Request: ${form.service}`,
        service_or_item_name: form.service,
        details: {
          service: form.service,
          budget: form.budget,
          message: form.message,
        },
      });
      setReceipt(res);
      setForm({
        name: '',
        email: '',
        phone: '',
        college_or_company: '',
        service: defaultService,
        budget: '₹5,000 – ₹15,000',
        message: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/70">
      <div className="container mx-auto px-4 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Get In Touch"
              title="Request a Custom Roadmap & Quote"
              subtitle="Share your goals for websites, mobile apps, college workshops, or final-year project mentoring—and receive a clear proposal within 24 hours."
              className="mb-6"
            />

            <div className="space-y-3 mb-7">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#070D19]">
                <span className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center">
                  <Reply className="w-4 h-4" />
                </span>
                Reply within 24 hours with scope &amp; timeline
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-[#070D19]">
                <span className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </span>
                Transparent student &amp; startup-friendly pricing
              </div>
            </div>

            <div className="inline-flex items-center gap-3.5 bg-white border border-slate-200 rounded-2xl px-5 py-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#072756] text-white flex items-center justify-center">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Direct Support Line</span>
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="font-heading font-bold text-base text-[#070D19] hover:text-[#008CFF]"
                >
                  {settings.contact_phone}
                </a>
              </div>
            </div>
          </div>

          {/* Right Aeline Card Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-9 shadow-aeline-lg">
            {receipt ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-heading font-bold text-2xl text-[#070D19]">Quote Request Saved</h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">{receipt.message}</p>
                <div className="inline-block bg-[#EFF6FF] text-[#072756] py-2 px-4 rounded-full text-sm font-mono font-bold">
                  Ref: {receipt.referenceId}
                </div>
                <div className="flex flex-wrap gap-3 justify-center pt-2">
                  <a
                    href={receipt.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-full text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="btn-aeline-outline text-sm py-2.5 px-5"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold p-3 rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Full Name *"
                    className="aeline-input"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email Address *"
                    className="aeline-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone / WhatsApp *"
                    className="aeline-input"
                  />
                  <input
                    type="text"
                    value={form.college_or_company}
                    onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                    placeholder="Company / College"
                    className="aeline-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="aeline-input"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="aeline-input"
                  >
                    <option value="Student / Affordable (< ₹5,000)">Student / Affordable (&lt; ₹5,000)</option>
                    <option value="₹5,000 – ₹15,000">₹5,000 – ₹15,000</option>
                    <option value="₹15,000 – ₹40,000">₹15,000 – ₹40,000</option>
                    <option value="₹40,000+ Custom Suite">₹40,000+ Custom Suite</option>
                  </select>
                </div>

                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your project goals, features, or training needs *"
                  className="w-full p-4 bg-[#F7F9FC] border border-slate-200 text-[#070D19] text-sm rounded-xl focus:outline-none focus:bg-white focus:border-[#008CFF] focus:ring-4 focus:ring-[#008CFF]/10"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-aeline-primary w-full py-3.5 disabled:opacity-70"
                >
                  {submitting ? 'Submitting Request...' : 'Request A Free Quote'}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
