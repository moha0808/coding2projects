import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Clock, Check, BookOpen, ArrowRight } from 'lucide-react';
import { PageHeader, SectionTitle } from '../components/StartupUI';
import { CardVisualBanner } from '../components/TechVisuals';
import SubmissionModal from '../components/SubmissionModal';
import { apiGet, useSeo } from '../utils/api';

const CATEGORIES = ['All', 'Programming', 'Web & App', 'Data & AI', 'Design'];

export default function CoursesPage() {
  useSeo({
    title: 'Courses',
    description:
      'Browse Coding2Projects courses: Python, Java, C/C++, Full Stack, MERN Stack, Flutter, UI/UX Figma, Data Analytics, Power BI, SQL, AI/ML, Generative AI, and Web Development.',
  });

  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollCourse, setEnrollCourse] = useState(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (search.trim()) params.set('search', search.trim());

    apiGet(`/courses?${params.toString()}`)
      .then((d) => setCourses(d.courses || []))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="bg-[#060608] text-zinc-300">
      <PageHeader
        title="Technology Courses"
        breadcrumb="Courses"
        subtitle="Explore practical, mentor-led courses crafted for students, freshers, and aspiring software engineers."
      />

      <section className="py-20 bg-[#0A0A0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <SectionTitle eyebrow="Course Catalog" title="Find Your" heavyTitle="Ideal Learning Track" />

          <div className="bg-[#0D0D12] border border-white/10 p-4 rounded-2xl mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                    category === cat
                      ? 'bg-[#FF5A1F] text-white'
                      : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#FF5A1F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Python, MERN, GenAI..."
                className="studio-input pl-10 rounded-full h-11"
              />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-zinc-400">Loading courses...</div>
          ) : courses.length === 0 ? (
            <div className="studio-card p-12 text-center">
              <BookOpen className="w-10 h-10 text-[#FF5A1F] mx-auto mb-3" />
              <h4 className="font-heading font-bold text-xl text-white mb-2">
                No Matching Courses Found
              </h4>
              <p className="text-sm text-zinc-400 mb-5">
                Try clearing your search filter or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
                className="btn-studio-orange text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {courses.map((course) => (
                <div key={course.id} className="studio-card overflow-hidden flex flex-col group">
                  <CardVisualBanner
                    theme={course.image_theme}
                    badge={course.badge || course.category}
                    subtitle={course.format}
                    title={course.title}
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-2.5">
                      <span className="inline-flex items-center gap-1 text-[#FF5A1F] font-semibold">
                        <Clock className="w-3.5 h-3.5" /> {course.duration}
                      </span>
                      <span>{course.level}</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                      {course.description}
                    </p>

                    <div className="bg-white/[0.03] border border-white/10 p-3.5 rounded-xl mb-5 space-y-1.5">
                      {(course.syllabus || []).slice(0, 3).map((mod) => (
                        <div key={mod} className="flex items-center gap-2 text-xs text-zinc-200">
                          <Check className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" strokeWidth={2.5} />
                          <span className="truncate">{mod}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                      <span className="text-[11px] font-semibold text-zinc-300 bg-white/[0.05] border border-white/10 px-3 py-1 rounded-full truncate">
                        {course.format}
                      </span>
                      <div className="flex gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedCourse(course)}
                          className="px-3.5 py-2 text-xs font-semibold border border-white/20 text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] rounded-full"
                        >
                          Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() => setEnrollCourse(course)}
                          className="btn-studio-orange text-xs py-2 px-4"
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-xl bg-[#0D0D12] rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 overflow-hidden max-h-[92dvh] flex flex-col">
            <div className="bg-[#09090D] border-b border-white/10 text-white p-5 sm:p-6 flex items-start justify-between shrink-0">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]">
                  {selectedCourse.category} • {selectedCourse.duration}
                </span>
                <h3 className="font-heading font-bold text-2xl text-white mt-1">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close syllabus"
                className="text-zinc-400 hover:text-white font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto">
              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedCourse.description}
              </p>

              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-2.5">
                  Core Curriculum Modules
                </h4>
                <ul className="space-y-2">
                  {(selectedCourse.syllabus || []).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm bg-white/[0.04] border border-white/10 px-4 py-2.5 rounded-xl text-white font-medium"
                    >
                      <Check className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-2.5">
                  Key Learning Outcomes
                </h4>
                <ul className="space-y-2">
                  {(selectedCourse.outcomes || []).map((out) => (
                    <li key={out} className="flex items-center gap-2 text-sm text-zinc-400">
                      <ArrowRight className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                      {out}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div>
                  <span className="text-xs text-zinc-400 block">Format: {selectedCourse.format}</span>
                  <span className="font-heading font-bold text-sm text-white">
                    Level: {selectedCourse.level}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const c = selectedCourse;
                    setSelectedCourse(null);
                    setEnrollCourse(c);
                  }}
                  className="btn-studio-orange text-sm"
                >
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <SubmissionModal
        open={Boolean(enrollCourse)}
        onClose={() => setEnrollCourse(null)}
        type="course_enrollment"
        title="Course Enrollment"
        itemId={enrollCourse?.id}
        itemName={enrollCourse?.title}
      />
    </div>
  );
}
