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
    <div>
      <PageHeader
        title="Final Year Project Development"
        breadcrumb="Final Year Projects"
        subtitle="Guided academic project development and mentoring—helping you understand, customize, and present your own work with confidence."
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <SectionTitle
                eyebrow="Guided Academic Mentoring"
                title="Build Your Final Year Project With Confidence."
                subtitle="Affordable, industry-oriented final-year project assistance for BE/B.Tech, ME/M.Tech, MCA, BCA, and B.Sc students."
                className="mb-6"
              />

              <div className="bg-[#EFF6FF] border border-[#008CFF]/20 p-6 rounded-2xl mb-8">
                <div className="flex items-center gap-2 font-heading font-bold text-[#070D19] mb-1.5">
                  <ShieldCheck className="w-5 h-5 text-[#008CFF]" />
                  Our Guided Mentoring Philosophy
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We position every capstone as <strong>guided academic mentoring</strong>. Our
                  engineers walk you through architecture, line-by-line logic, testing, and viva
                  Q&amp;A so you can <strong>customize and confidently present your own work</strong>.
                </p>
              </div>

              <h4 className="font-heading font-bold text-lg text-[#070D19] mb-4">
                10-Step End-to-End Mentoring Support
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MENTORING_SERVICES.map((svc) => (
                  <div
                    key={svc}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#070D19] bg-[#F7F9FC] border border-slate-200/80 px-4 py-3 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-[#008CFF] shrink-0" strokeWidth={2.5} />
                    <span className="capitalize">{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 aeline-dark-surface text-white p-7 sm:p-8 rounded-3xl border border-slate-800 shadow-aeline-lg">
              <div className="flex items-center gap-2.5 mb-2">
                <GraduationCap className="w-6 h-6 text-[#008CFF]" />
                <h3 className="font-heading font-bold text-xl text-white">
                  Discuss Your Final Year Project
                </h3>
              </div>
              <p className="text-slate-300 text-sm mb-6">
                Submit your domain or rough idea to schedule a free mentoring &amp; architecture call.
              </p>

              {receipt ? (
                <div className="bg-white text-[#070D19] p-6 rounded-2xl text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-heading font-bold text-lg">Project Enquiry Received!</h4>
                  <p className="text-sm text-slate-600">{receipt.message}</p>
                  <div className="bg-[#EFF6FF] py-2 px-4 rounded-full font-mono text-sm font-bold inline-block">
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
                      className="btn-aeline-outline text-sm py-2.5"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {error && (
                    <div className="bg-rose-500/20 border border-rose-400 text-white text-xs p-3 rounded-xl flex items-center gap-2">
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
                    className="w-full h-11 px-4 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full h-11 px-4 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone / WhatsApp *"
                      className="w-full h-11 px-4 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={form.college_or_company}
                      onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                      placeholder="College Name"
                      className="w-full h-11 px-4 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
                    />
                    <select
                      value={form.degree}
                      onChange={(e) => setForm({ ...form, degree: e.target.value })}
                      className="w-full h-11 px-3 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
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
                    className="w-full h-11 px-3 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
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
                    className="w-full p-3.5 bg-white text-[#070D19] text-sm rounded-xl focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-aeline-accent w-full py-3 disabled:opacity-70"
                  >
                    {submitting ? 'Submitting...' : 'Discuss Your Project'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F9FC] border-t border-slate-200/70">
        <div className="container mx-auto px-4 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Supported Domains"
            title="11 High-Impact Academic Project Domains"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECT_DOMAINS.map((domain, idx) => (
              <div key={domain} className="aeline-card p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#008CFF] flex items-center justify-center shrink-0">
                  {idx % 2 === 0 ? <Cpu className="w-5 h-5" /> : <BookOpenCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-[#070D19] mb-1">
                    {domain}
                  </h4>
                  <p className="text-xs text-slate-600">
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
