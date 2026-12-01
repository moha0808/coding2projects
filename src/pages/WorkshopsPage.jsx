import React, { useEffect, useState } from 'react';
import { Calendar, Building2, Wrench, Award, Check, ArrowRight, MapPin, UserCheck } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import SubmissionModal from '../components/SubmissionModal';
import { apiGet, useSeo } from '../utils/api';

const WORKSHOP_CATEGORIES = [
  'Python Workshop',
  'AI & ML Workshop',
  'Data Analytics Workshop',
  'Cybersecurity Workshop',
  'Web Development Workshop',
  'UI/UX Design Workshop',
  'Power BI Workshop',
  'IoT Workshop',
  'Full Stack Development Workshop',
];

const FORMATS = [
  { title: 'One-Day Workshops', desc: 'Focused 6-hour sprint from fundamentals to a working mini project.' },
  { title: 'Two-Day Workshops', desc: 'Deep hands-on lab bootcamp covering architecture, coding & live deployment.' },
  { title: 'Five-Day Workshops', desc: 'Comprehensive semester-prep or placement intensive with team demos.' },
  { title: 'College-Level & Custom Programs', desc: 'Tailored syllabus aligned with university departments & institutional goals.' },
];

export default function WorkshopsPage() {
  useSeo({
    title: 'Technical Workshops',
    description:
      'Hands-on 1-day, 2-day, and 5-day Technical Workshops for colleges and students in Python, AI & ML, Data Analytics, Cybersecurity, Web Dev, UI/UX, Power BI, IoT, and Full Stack.',
  });

  const [workshops, setWorkshops] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [institutionalOpen, setInstitutionalOpen] = useState(false);

  useEffect(() => {
    apiGet('/events?type=workshop')
      .then((d) => setWorkshops(d.events || []))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Technical Workshops"
        breadcrumb="Workshops"
        subtitle="Practical, hands-on campus and online technical workshops designed for colleges and engineering students."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow="Workshop Categories"
                title="9 Hands-On"
                heavyTitle="Workshop Domains"
                subtitle="Every Coding2Projects workshop prioritizes live coding over slides. Students build real artifacts and earn verified certificates."
                className="mb-6"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {WORKSHOP_CATEGORIES.map((cat) => (
                  <div
                    key={cat}
                    className="flex items-center gap-2.5 bg-[#0D0D12] border border-white/10 px-4 py-3 rounded-xl font-medium text-sm text-white"
                  >
                    <Wrench className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                    <span>{cat}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setInstitutionalOpen(true)}
                className="btn-studio-orange text-sm"
              >
                <Building2 className="w-4 h-4" /> Request Custom College Workshop
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FORMATS.map((f) => (
                <div key={f.title} className="studio-card p-6">
                  <h4 className="font-heading font-bold text-lg text-white mb-2">{f.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
              <div className="sm:col-span-2 bg-[#0D0D12] border border-[#FF5A1F]/35 text-white p-6 rounded-2xl">
                <div className="flex items-center gap-2 text-[#FF5A1F] text-xs font-semibold uppercase mb-2">
                  <Award className="w-4 h-4" /> Included In Every Workshop
                </div>
                <div className="flex flex-wrap gap-5 text-sm text-zinc-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF5A1F]" /> Hands-on datasets &amp; starter code
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF5A1F]" /> Workshop Certificates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Upcoming Workshops"
            title="Join Our Next"
            heavyTitle="Hands-On Bootcamp"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {workshops.map((w) => (
              <div key={w.id} className="studio-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-semibold uppercase px-3 py-1 bg-white/[0.08] text-white rounded-full">
                      {w.duration_label}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 bg-[#FF5A1F]/15 text-[#FF5A1F] border border-[#FF5A1F]/30 rounded-full">
                      {w.price}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-white mb-2">{w.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">{w.description}</p>
                </div>

                <div>
                  <div className="bg-white/[0.03] border border-white/10 p-4 rounded-xl space-y-2 text-xs font-medium text-zinc-200 mb-5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#FF5A1F]" />
                      <span>{w.date_time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-[#FF5A1F]" />
                      <span>{w.speaker_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#FF5A1F]" />
                      <span>
                        {w.mode} • Status: {w.status}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvent(w)}
                    className="btn-studio-orange w-full text-xs py-3"
                  >
                    Register for Workshop <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubmissionModal
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        type="event_registration"
        title="Workshop Registration"
        itemId={selectedEvent?.id}
        itemName={selectedEvent?.title}
      />

      <SubmissionModal
        open={institutionalOpen}
        onClose={() => setInstitutionalOpen(false)}
        type="quote"
        title="Institutional Workshop Request"
        itemName="Custom College Technical Workshop"
        extraLabel="Department, Expected Participants & Preferred Duration (1/2/5 Days)"
      />
    </div>
  );
}
