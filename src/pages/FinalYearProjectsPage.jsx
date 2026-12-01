import React, { useState } from 'react';
import {
  Check,
  GraduationCap,
  Cpu,
  ShieldCheck,
  BookOpenCheck,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { apiPost, useSeo } from '../utils/api';

const PROJECT_DOMAINS = [
  'Artificial Intelligence & Machine Learning',
  'Data Science & Data Analytics',
  'Python Projects',
  'Web Application Development',
  'Mobile Application Development',
  'Java Projects',
  'Cloud Computing',
  'Internet of Things (IoT)',
  'Cybersecurity',
  'Deep Learning',
  'Generative AI',
];

const MENTORING_SERVICES = [
  'Project idea selection',
  'Project architecture',
  'Frontend development',
  'Backend development',
  'Database integration',
  'Documentation',
  'Research paper assistance',
  'Project testing',
  'Deployment',
  'Project explanation and mentoring',
];

export default function FinalYearProjectsPage() {
  useSeo({
    title: 'Final Year Projects',
    description:
      'Guided academic final-year project development and mentoring for BE/B.Tech, ME/M.Tech, MCA, BCA & B.Sc students across AI/ML, Python, Java, Web, Mobile, Cloud, IoT, Cybersecurity & GenAI.',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college_or_company: '',
    degree: 'B.Tech / BE',
    domain: PROJECT_DOMAINS[0],
    idea: '',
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
        type: 'project_enquiry',
        name: form.name,
        email: form.email,
        phone: form.phone,
        college_or_company: `${form.college_or_company} (${form.degree})`,
        subject: `Final Year Project Enquiry: ${form.domain}`,
        service_or_item_name: form.domain,
        details: {
          degree: form.degree,
          domain: form.domain,
          idea: form.idea,
        },
      });
      setReceipt(res);
      setForm({
        name: '',
        email: '',
        phone: '',
        college_or_company: '',
        degree: 'B.Tech / BE',
        domain: PROJECT_DOMAINS[0],
        idea: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Final Year Project Development"
        breadcrumb="Final Year Projects"
        subtitle="Guided academic project development and mentoring—helping you understand, customize, and present your own work with confidence."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <SectionTitle
                eyebrow="Guided Academic Mentoring"
                title="Build Your Final Year Project"
                heavyTitle="With Confidence."
                subtitle="Affordable, industry-oriented final-year project assistance for BE/B.Tech, ME/M.Tech, MCA, BCA, and B.Sc students."
                className="mb-6"
              />

              <div className="bg-[#0D0D12] border border-[#FF5A1F]/35 p-6 rounded-2xl mb-8">
                <div className="flex items-center gap-2 font-heading font-bold text-white mb-1.5">
                  <ShieldCheck className="w-5 h-5 text-[#FF5A1F]" />
                  Our Guided Mentoring Philosophy
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  We position every capstone as <strong className="text-white">guided academic mentoring</strong>. Our
                  engineers walk you through architecture, line-by-line logic, testing, and viva
                  Q&amp;A so you can <strong className="text-white">customize and confidently present your own work</strong>.
                </p>
              </div>

              <h4 className="font-heading font-bold text-lg text-white mb-4">
                10-Step End-to-End Mentoring Support
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MENTORING_SERVICES.map((svc) => (
                  <div
                    key={svc}
                    className="flex items-center gap-2.5 text-sm font-medium text-white bg-[#0D0D12] border border-white/10 px-4 py-3 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-[#FF5A1F] shrink-0" strokeWidth={2.5} />
                    <span className="capitalize">{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0D0D12] border border-white/15 text-white p-7 sm:p-8 rounded-3xl">
              <div className="flex items-center gap-2.5 mb-2">
                <GraduationCap className="w-6 h-6 text-[#FF5A1F]" />
                <h3 className="font-heading font-bold text-xl text-white">
                  Discuss Your Final Year Project
                </h3>
              </div>
              <p className="text-zinc-400 text-sm mb-6">
                Submit your domain or rough idea to schedule a free mentoring &amp; architecture call.
              </p>

              {receipt ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="font-heading font-bold text-lg text-white">Project Enquiry Received!</h4>
                  <p className="text-sm text-zinc-400">{receipt.message}</p>
                  <div className="bg-white/[0.06] border border-white/15 py-2 px-4 rounded-full font-mono text-sm font-bold text-[#FF5A1F] inline-block">
                    Ref: {receipt.referenceId}
                  </div>
                  <div className="flex flex-col gap-2">
                    <a
                      href={receipt.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white font-semibold py-2.5 px-4 rounded-full text-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="btn-studio-outline text-sm py-2.5"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {error && (
                    <div className="bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs p-3 rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Student Name *"
                    className="studio-input h-11"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address *"
                      className="studio-input h-11"
                    />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone / WhatsApp *"
                      className="studio-input h-11"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={form.college_or_company}
                      onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                      placeholder="College Name"
                      className="studio-input h-11"
                    />
                    <select
                      value={form.degree}
                      onChange={(e) => setForm({ ...form, degree: e.target.value })}
                      className="studio-input h-11"
                    >
                      <option>B.Tech / BE</option>
                      <option>M.Tech / ME</option>
                      <option>MCA</option>
                      <option>BCA</option>
                      <option>B.Sc CS / IT</option>
                    </select>
                  </div>
                  <select
                    value={form.domain}
                    onChange={(e) => setForm({ ...form, domain: e.target.value })}
                    className="studio-input h-11"
                  >
                    {PROJECT_DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={3}
                    required
                    value={form.idea}
                    onChange={(e) => setForm({ ...form, idea: e.target.value })}
                    placeholder="Describe your topic, team size, or deadline *"
                    className="w-full p-3.5 bg-[#121219] border border-white/15 text-white placeholder:text-zinc-500 text-base sm:text-sm rounded-xl focus:outline-none focus:bg-[#171721] focus:border-[#FF5A1F]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-studio-orange w-full py-3 disabled:opacity-70"
                  >
                    {submitting ? 'Submitting...' : 'Discuss Your Project'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Supported Domains"
            title="11 High-Impact"
            heavyTitle="Project Domains"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECT_DOMAINS.map((domain, idx) => (
              <div key={domain} className="studio-card p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center shrink-0">
                  {idx % 2 === 0 ? <Cpu className="w-5 h-5" /> : <BookOpenCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-white mb-1">
                    {domain}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    Architecture, codebase walkthrough, research documentation &amp; viva prep included.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
