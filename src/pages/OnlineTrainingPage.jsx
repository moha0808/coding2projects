import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video,
  PlayCircle,
  FileCode2,
  FolderGit2,
  MessageSquareMore,
  Award,
  Compass,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { CardVisualBanner } from '../components/TechVisuals';
import SubmissionModal from '../components/SubmissionModal';
import { apiGet, useSeo } from '../utils/api';

const TRAINING_FEATURES = [
  { icon: Video, title: 'Live Interactive Classes', desc: 'Instructor-led live coding cohorts with real-time Q&A and debugging.' },
  { icon: PlayCircle, title: 'Recorded Sessions', desc: 'Revisit every class recording anytime to revise concepts at your own pace.' },
  { icon: FileCode2, title: 'Practical Assignments', desc: 'Weekly hands-on coding exercises reviewed for clean logic and best practices.' },
  { icon: FolderGit2, title: 'Real-Time Projects', desc: 'Build deployable industry-style projects that strengthen your GitHub & resume.' },
  { icon: MessageSquareMore, title: 'Doubt-Clearing Sessions', desc: 'Dedicated mentor office hours to resolve bugs and conceptual gaps.' },
  { icon: Award, title: 'Completion Certificates', desc: 'Verified course completion certificates upon finishing assignments & capstone.' },
  { icon: Compass, title: 'Career Guidance', desc: 'Resume structuring, LinkedIn/GitHub optimization, and interview prep.' },
];

export default function OnlineTrainingPage() {
  useSeo({
    title: 'Online IT Training',
    description:
      'Industry-oriented online IT training in Python, Java, C/C++, Full Stack, MERN, Flutter, Figma UI/UX, Data Analytics, Power BI, SQL, AI/ML, and Generative AI.',
  });

  const [courses, setCourses] = useState([]);
  const [modal, setModal] = useState({ open: false, item: null });

  useEffect(() => {
    apiGet('/courses')
      .then((d) => setCourses(d.courses || []))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Online Technical Training"
        breadcrumb="Online Training"
        subtitle="Industry-oriented live cohorts designed to take you from core fundamentals to deployable real-world projects."
      />

      <section className="py-20 bg-[#060608] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle
            centered
            eyebrow="How We Train"
            title="Everything You Need to"
            heavyTitle="Master Modern Tech"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRAINING_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="studio-card p-6">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white mb-2">{f.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}

            <div className="bg-[#0D0D12] border border-[#FF5A1F]/35 rounded-2xl p-6 text-white flex flex-col justify-between">
              <div>
                <h4 className="font-heading font-bold text-xl text-white mb-2">
                  Ready to Start Learning?
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  Register for upcoming weekday or weekend batches with flexible student schedules.
                </p>
              </div>
              <Link to="/register" className="btn-studio-orange text-xs w-full py-3">
                Student Registration <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionTitle
              eyebrow="Course Tracks"
              title="13 Career-Focused"
              heavyTitle="Technology Programs"
              className="mb-0"
            />
            <Link to="/courses" className="btn-studio-outline text-sm shrink-0">
              Search &amp; Filter Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((c) => (
              <div key={c.id} className="studio-card overflow-hidden flex flex-col group">
                <CardVisualBanner
                  theme={c.image_theme}
                  badge={c.category}
                  subtitle={c.format}
                  title={c.title}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 mb-2">
                    <span className="inline-flex items-center gap-1 text-[#FF5A1F]">
                      <Clock className="w-3.5 h-3.5" /> {c.duration}
                    </span>
                    <span className="text-zinc-300">{c.level}</span>
                  </div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">{c.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-1">
                    {c.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setModal({ open: true, item: c })}
                    className="btn-studio-orange text-xs w-full py-3"
                  >
                    Enroll in {c.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubmissionModal
        open={modal.open}
        onClose={() => setModal({ open: false, item: null })}
        type="course_enrollment"
        title="Online Training Enrollment"
        itemId={modal.item?.id}
        itemName={modal.item?.title}
      />
    </div>
  );
}
