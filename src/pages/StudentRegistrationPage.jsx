import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, AlertCircle, GraduationCap } from 'lucide-react';
import { PageHeader } from '../components/StartupUI';
import { apiGet, apiPost, useSeo } from '../utils/api';

export default function StudentRegistrationPage() {
  useSeo({
    title: 'Student Registration',
    description:
      'Register for Coding2Projects Online Courses, Technical Webinars, or Hands-On Workshops.',
  });

  const [courses, setCourses] = useState([]);
  const [events, setEvents] = useState([]);
  const [programType, setProgramType] = useState('course');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college_or_company: '',
    degree: 'BE / B.Tech',
    selectedItem: '',
    batchPreference: 'Evening / Weekend Live Batch',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    Promise.all([apiGet('/courses'), apiGet('/events')])
      .then(([cRes, eRes]) => {
        const cList = cRes.courses || [];
        const eList = eRes.events || [];
        setCourses(cList);
        setEvents(eList);
        if (cList.length > 0) {
          setForm((f) => ({ ...f, selectedItem: cList[0].title }));
        }
      })
      .catch(() => {});
  }, []);

  const currentOptions =
    programType === 'course'
      ? courses.map((c) => ({ id: c.id, label: `${c.title} (${c.duration} • ${c.level})` }))
      : events
          .filter((e) => e.type === programType)
          .map((e) => ({ id: e.id, label: `${e.title} (${e.date_time})` }));

  const handleTypeSwitch = (nextType) => {
    setProgramType(nextType);
    const list =
      nextType === 'course' ? courses : events.filter((e) => e.type === nextType);
    setForm((f) => ({ ...f, selectedItem: list[0]?.title || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const submissionType =
        programType === 'course' ? 'course_enrollment' : 'event_registration';
      const res = await apiPost('/submissions', {
        type: submissionType,
        name: form.name,
        email: form.email,
        phone: form.phone,
        college_or_company: `${form.college_or_company} (${form.degree})`,
        subject: `Registration: ${form.selectedItem}`,
        service_or_item_name: form.selectedItem,
        details: {
          programType,
          degree: form.degree,
          batchPreference: form.batchPreference,
          notes: form.notes,
        },
      });
      setReceipt(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Student Registration"
        breadcrumb="Student Registration"
        subtitle="Enroll in an upcoming Online Training Cohort, Technical Webinar, or Hands-On Workshop."
      />

      <section className="py-20 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 lg:px-10 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-aeline-lg border border-slate-200/80 overflow-hidden">
            <div className="aeline-dark-surface text-white p-7 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#008CFF] text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl text-white">
                  Registration &amp; Seat Reservation
                </h2>
                <p className="text-sm text-slate-300">
                  Receive an instant confirmation Reference ID and schedule details.
                </p>
              </div>
            </div>

            <div className="p-7 sm:p-10">
              {receipt ? (
                <div className="text-center py-6 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h3 className="font-heading font-bold text-2xl text-[#070D19]">
                    You Are Registered!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">{receipt.message}</p>
                  <div className="bg-[#EFF6FF] inline-block px-5 py-2 rounded-full font-mono text-sm font-bold text-[#072756]">
                    Reference ID: {receipt.referenceId}
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-3">
                    <a
                      href={receipt.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-6 py-3 rounded-full text-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Confirm Batch on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="btn-aeline-outline text-sm"
                    >
                      Register Another Student
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#070D19] mb-2">
                      Select Program Category *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'course', label: 'Online Training Course' },
                        { id: 'webinar', label: 'Technical Webinar' },
                        { id: 'workshop', label: 'Hands-On Workshop' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleTypeSwitch(tab.id)}
                          className={`py-3 px-4 text-xs sm:text-sm font-semibold rounded-full border transition-colors ${
                            programType === tab.id
                              ? 'bg-[#072756] text-white border-[#072756]'
                              : 'bg-[#F7F9FC] text-[#070D19] border-slate-200 hover:border-[#008CFF]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-200 p-3.5 text-sm rounded-xl">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                      Choose Specific {programType} *
                    </label>
                    <select
                      required
                      value={form.selectedItem}
                      onChange={(e) => setForm({ ...form, selectedItem: e.target.value })}
                      className="aeline-input"
                    >
                      {currentOptions.map((opt) => (
                        <option key={opt.id} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Student full name"
                        className="aeline-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="aeline-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 73977 30585"
                        className="aeline-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        Current Qualification / Role
                      </label>
                      <select
                        value={form.degree}
                        onChange={(e) => setForm({ ...form, degree: e.target.value })}
                        className="aeline-input"
                      >
                        <option>BE / B.Tech</option>
                        <option>ME / M.Tech</option>
                        <option>MCA / BCA / B.Sc</option>
                        <option>Fresher / Job Seeker</option>
                        <option>Working Professional</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        College / Institution Name
                      </label>
                      <input
                        type="text"
                        value={form.college_or_company}
                        onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                        placeholder="College or university name"
                        className="aeline-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                        Preferred Schedule
                      </label>
                      <select
                        value={form.batchPreference}
                        onChange={(e) => setForm({ ...form, batchPreference: e.target.value })}
                        className="aeline-input"
                      >
                        <option>Evening / Weekend Live Batch</option>
                        <option>Weekday Morning Batch</option>
                        <option>Fast-Track Bootcamp</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#070D19] mb-1.5">
                      Learning Goals or Questions
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Optional: Tell us your prior coding experience or career goals..."
                      className="w-full p-4 bg-[#F7F9FC] border border-slate-200 text-[#070D19] text-sm rounded-xl focus:outline-none focus:bg-white focus:border-[#008CFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-aeline-primary w-full py-3.5 text-sm disabled:opacity-70"
                  >
                    {submitting ? 'Submitting Registration...' : 'Complete Registration'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
