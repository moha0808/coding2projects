import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, CheckCircle2, MessageCircle, AlertCircle, Clock } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { useSite } from '../context/SiteContext';
import { apiPost, buildWhatsAppUrl, useSeo } from '../utils/api';

export default function ContactPage() {
  useSeo({
    title: 'Contact Us',
    description:
      'Contact Coding2Projects for online IT courses, campus workshops, final-year project mentoring, and website or mobile app development quotes.',
  });

  const { settings } = useSite();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college_or_company: '',
    subject: '',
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
        type: 'contact',
        name: form.name,
        email: form.email,
        phone: form.phone,
        college_or_company: form.college_or_company,
        subject: form.subject,
        details: { message: form.message },
      });
      setReceipt(res);
      setForm({ name: '', email: '', phone: '', college_or_company: '', subject: '', message: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Contact Us"
        breadcrumb="Contact"
        subtitle="Have an idea or question? Reach out to our mentors and software engineers anytime."
      />

      <section className="py-20 bg-[#060608]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle centered eyebrow="Contact" title="Let’s Start a" heavyTitle="Conversation" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="studio-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-0.5">Call / WhatsApp</p>
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="font-heading font-bold text-base text-white hover:text-[#FF5A1F]"
                >
                  {settings.contact_phone}
                </a>
              </div>
            </div>

            <div className="studio-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-0.5">Email Us</p>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="font-heading font-bold text-base text-white hover:text-[#FF5A1F] break-all"
                >
                  {settings.contact_email}
                </a>
              </div>
            </div>

            <div className="studio-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-0.5">Location</p>
                <p className="font-heading font-bold text-sm text-white">
                  {settings.office_address}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#0D0D12] border border-white/10 rounded-3xl p-7 sm:p-9">
              {receipt ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="font-heading font-bold text-2xl text-white">
                    Message Delivered!
                  </h3>
                  <p className="text-sm text-zinc-400">{receipt.message}</p>
                  <div className="bg-white/[0.06] border border-white/15 inline-block px-4 py-1.5 rounded-full font-mono text-sm font-bold text-[#FF5A1F]">
                    Reference: {receipt.referenceId}
                  </div>
                  <div className="flex justify-center gap-3 pt-2">
                    <a
                      href={receipt.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-full text-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="btn-studio-outline text-sm py-2.5 px-5"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 bg-rose-500/15 text-rose-200 border border-rose-500/30 p-3.5 text-sm rounded-xl">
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
                      placeholder="Your Name *"
                      className="studio-input"
                    />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your Email *"
                      className="studio-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone / WhatsApp *"
                      className="studio-input"
                    />
                    <input
                      type="text"
                      value={form.college_or_company}
                      onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                      placeholder="College / Organization"
                      className="studio-input"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject *"
                    className="studio-input"
                  />

                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Message *"
                    className="w-full p-4 bg-[#121219] border border-white/15 text-white placeholder:text-zinc-500 text-base sm:text-sm rounded-xl focus:outline-none focus:border-[#FF5A1F]"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-studio-orange w-full py-3.5 disabled:opacity-70"
                  >
                    {submitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 bg-[#0D0D12] border border-white/15 text-white p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#FF5A1F]/15 blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] border border-[#FF5A1F]/30">
                  Instant Support
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-4 mb-3">
                  Prefer Direct WhatsApp Consultation?
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Chat directly with a Coding2Projects coordinator for fast answers on batch
                  timings, syllabus details, campus workshops, or website/app timelines.
                </p>

                <div className="bg-white/[0.04] border border-white/10 p-4 rounded-2xl space-y-1.5 text-sm mb-6">
                  <div className="flex items-center gap-2 text-[#FF5A1F] font-semibold">
                    <Clock className="w-4 h-4" /> Support Hours
                  </div>
                  <p className="text-zinc-200">{settings.office_hours}</p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  settings.whatsapp_number,
                  'Hello Coding2Projects! I would like to connect with your team.'
                )}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 px-6 rounded-full transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat Now on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
