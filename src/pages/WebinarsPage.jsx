import React, { useEffect, useState } from 'react';
import { Calendar, UserCheck, MapPin, Award, PlayCircle, ArrowRight, Video } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import SubmissionModal from '../components/SubmissionModal';
import { apiGet, useSeo } from '../utils/api';

const WEBINAR_TOPICS = [
  'Artificial Intelligence',
  'Generative AI',
  'Data Science',
  'Cybersecurity',
  'Full Stack Development',
  'UI/UX Design',
  'Cloud Computing',
  'Career Development',
  'Industry Trends',
];

const WEBINAR_FEATURES = [
  { icon: Calendar, title: 'Upcoming Webinar Schedule', desc: 'Regular weekend and evening technical masterclasses.' },
  { icon: UserCheck, title: 'Industry Speaker Profiles', desc: 'Sessions hosted by practicing architects, ML engineers, and mentors.' },
  { icon: Video, title: 'Free & Paid Webinars', desc: 'Accessible community sessions plus deep-dive paid masterclasses.' },
  { icon: PlayCircle, title: 'Webinar Recordings', desc: 'Access recorded replays so you never miss critical demos.' },
  { icon: Award, title: 'Participation Certificates', desc: 'Receive verified e-certificates after attending live webinars.' },
];

export default function WebinarsPage() {
  useSeo({
    title: 'Technical Webinars',
    description:
      'Join Coding2Projects expert-led webinars on AI, Generative AI, Data Science, Cybersecurity, Full Stack, UI/UX, Cloud Computing, and Career Development.',
  });

  const [webinars, setWebinars] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    apiGet('/events?type=webinar')
      .then((d) => setWebinars(d.events || []))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Technical Webinars"
        breadcrumb="Webinars"
        subtitle="Expert-led live sessions on emerging tech, industry architecture, and career acceleration."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Webinar Tracks"
                title="High-Impact Topics for"
                heavyTitle="Students & Professionals"
                subtitle="Practical demos, architecture breakdowns, and hiring expectations across 9 core technology and career tracks."
                className="mb-6"
              />
              <div className="flex flex-wrap gap-2">
                {WEBINAR_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="px-3.5 py-1.5 bg-white/[0.05] text-zinc-200 font-semibold text-xs rounded-full border border-white/15"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WEBINAR_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="studio-card p-6">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-base text-white mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-sm text-zinc-400">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="Upcoming Schedule"
            title="Reserve Your Seat for"
            heavyTitle="Upcoming Webinars"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {webinars.map((w) => (
              <div key={w.id} className="studio-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase px-3 py-1 bg-white/[0.08] text-white rounded-full">
                      {w.category}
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
                      <span>
                        {w.speaker_name} — {w.speaker_role}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#FF5A1F]" />
                      <span>
                        {w.mode} • {w.duration_label} • Status: {w.status}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvent(w)}
                    className="btn-studio-orange w-full text-xs py-3"
                  >
                    Register for Webinar <ArrowRight className="w-3.5 h-3.5" />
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
        title="Webinar Registration"
        itemId={selectedEvent?.id}
        itemName={selectedEvent?.title}
        extraLabel="Questions for the Speaker"
      />
    </div>
  );
}
