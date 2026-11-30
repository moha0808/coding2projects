import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  FolderKanban,
  MessageSquareQuote,
  Inbox,
  Bell,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  ExternalLink,
  Save,
} from 'lucide-react';
import { BrandLogo } from '../components/StartupUI';
import { useSite } from '../context/SiteContext';
import { apiDelete, apiGet, apiPatch, apiPost, apiPut, useSeo } from '../utils/api';

const TABS = [
  { id: 'overview', label: 'Overview & Stats', icon: LayoutDashboard },
  { id: 'submissions', label: 'Enquiries & Leads', icon: Inbox },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'events', label: 'Webinars & Workshops', icon: Calendar },
  { id: 'projects', label: 'Portfolio Projects', icon: FolderKanban },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'notifications', label: 'Emails & Subscribers', icon: Bell },
];

export default function AdminDashboardPage() {
  useSeo({ title: 'Admin Dashboard', description: 'Coding2Projects Admin Management Console' });
  const navigate = useNavigate();
  const { refreshSiteData } = useSite();

  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [settingsForm, setSettingsForm] = useState({});
  const [courses, setCourses] = useState([]);
  const [events, setEvents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [toast, setToast] = useState('');

  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'Programming',
    duration: '8 Weeks',
    level: 'Beginner',
    format: 'Live Interactive',
    image_theme: 'python',
    description: '',
    badge: 'New',
    popular: true,
  });

  const [newEvent, setNewEvent] = useState({
    type: 'webinar',
    title: '',
    category: 'Generative AI',
    date_time: '',
    duration_label: '90 Mins Live',
    speaker_name: '',
    speaker_role: 'Technical Mentor',
    mode: 'Online',
    fee_type: 'Free',
    price: 'Free',
    status: 'Open',
    description: '',
  });

  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Web Application',
    client_or_domain: '',
    tech_stack: 'React, Node.js, Tailwind CSS',
    description: '',
    outcomes: '',
    featured: true,
    image_theme: 'web',
  });

  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    role: '',
    company_or_college: '',
    category: 'Student',
    rating: 5,
    quote: '',
    verified: true,
    published: true,
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAll = useCallback(async () => {
    try {
      const [ov, c, e, p, t, s, n] = await Promise.all([
        apiGet('/admin/overview'),
        apiGet('/admin/courses'),
        apiGet('/admin/events'),
        apiGet('/admin/projects'),
        apiGet('/admin/testimonials'),
        apiGet('/admin/submissions'),
        apiGet('/admin/notifications'),
      ]);
      setOverview(ov);
      setSettingsForm(ov.settings || {});
      setCourses(c.courses || []);
      setEvents(e.events || []);
      setProjects(p.projects || []);
      setTestimonials(t.testimonials || []);
      setSubmissions(s.submissions || []);
      setNotifications(n.notifications || []);
      setSubscribers(n.subscribers || []);
    } catch {
      localStorage.removeItem('c2p_admin_token');
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (!localStorage.getItem('c2p_admin_token')) {
      navigate('/admin/login');
      return;
    }
    loadAll();
  }, [loadAll, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('c2p_admin_token');
    localStorage.removeItem('c2p_admin_user');
    navigate('/admin/login');
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    await apiPut('/admin/settings', settingsForm);
    await refreshSiteData();
    notify('Company statistics and contact settings updated!');
  };

  const createCourse = async (e) => {
    e.preventDefault();
    await apiPost('/admin/courses', newCourse);
    setNewCourse({
      title: '',
      category: 'Programming',
      duration: '8 Weeks',
      level: 'Beginner',
      format: 'Live Interactive',
      image_theme: 'python',
      description: '',
      badge: 'New',
      popular: true,
    });
    await loadAll();
    await refreshSiteData();
    notify('Course added successfully.');
  };

  const toggleCoursePopular = async (c) => {
    await apiPut(`/admin/courses/${c.id}`, { popular: !c.popular });
    await loadAll();
    await refreshSiteData();
  };

  const removeCourse = async (id) => {
    await apiDelete(`/admin/courses/${id}`);
    await loadAll();
    await refreshSiteData();
    notify('Course deleted.');
  };

  const createEvent = async (e) => {
    e.preventDefault();
    await apiPost('/admin/events', newEvent);
    setNewEvent({
      type: 'webinar',
      title: '',
      category: 'Generative AI',
      date_time: '',
      duration_label: '90 Mins Live',
      speaker_name: '',
      speaker_role: 'Technical Mentor',
      mode: 'Online',
      fee_type: 'Free',
      price: 'Free',
      status: 'Open',
      description: '',
    });
    await loadAll();
    await refreshSiteData();
    notify('Event published.');
  };

  const removeEvent = async (id) => {
    await apiDelete(`/admin/events/${id}`);
    await loadAll();
    await refreshSiteData();
    notify('Event deleted.');
  };

  const createProject = async (e) => {
    e.preventDefault();
    await apiPost('/admin/projects', newProject);
    setNewProject({
      title: '',
      category: 'Web Application',
      client_or_domain: '',
      tech_stack: 'React, Node.js, Tailwind CSS',
      description: '',
      outcomes: '',
      featured: true,
      image_theme: 'web',
    });
    await loadAll();
    await refreshSiteData();
    notify('Portfolio project added.');
  };

  const removeProject = async (id) => {
    await apiDelete(`/admin/projects/${id}`);
    await loadAll();
    await refreshSiteData();
    notify('Project deleted.');
  };

  const createTestimonial = async (e) => {
    e.preventDefault();
    await apiPost('/admin/testimonials', newTestimonial);
    setNewTestimonial({
      name: '',
      role: '',
      company_or_college: '',
      category: 'Student',
      rating: 5,
      quote: '',
      verified: true,
      published: true,
    });
    await loadAll();
    await refreshSiteData();
    notify('Verified testimonial added.');
  };

  const toggleTestimonialPublish = async (t) => {
    await apiPut(`/admin/testimonials/${t.id}`, { published: !t.published });
    await loadAll();
    await refreshSiteData();
  };

  const removeTestimonial = async (id) => {
    await apiDelete(`/admin/testimonials/${id}`);
    await loadAll();
    await refreshSiteData();
    notify('Testimonial deleted.');
  };

  const updateSubmissionStatus = async (id, status) => {
    await apiPatch(`/admin/submissions/${id}`, { status });
    await loadAll();
    notify(`Updated submission status to ${status}.`);
  };

  const deleteSubmission = async (id) => {
    await apiDelete(`/admin/submissions/${id}`);
    await loadAll();
    notify('Submission removed.');
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col lg:flex-row">
      <aside className="w-full lg:w-64 bg-[#070D19] text-white shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
        <div>
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3">
            <BrandLogo onDark />
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/"
                className="px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold"
              >
                Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-full bg-rose-500/20 text-white text-xs font-semibold"
              >
                Exit
              </button>
            </div>
          </div>
          <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`lg:w-full whitespace-nowrap shrink-0 flex items-center gap-2.5 lg:gap-3 px-3.5 lg:px-4 py-2.5 lg:py-3 text-xs sm:text-sm font-medium rounded-full lg:rounded-xl transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#008CFF] text-white font-semibold'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2.5 rounded-full"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-rose-500/20 hover:bg-rose-500 text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {toast && (
          <div className="mb-5 bg-emerald-600 text-white px-4 py-3 rounded-2xl text-sm font-semibold flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
            {toast}
          </div>
        )}

        {activeTab === 'overview' && overview && (
          <div className="space-y-8">
            <div>
              <h1 className="font-heading font-bold text-2xl text-[#070D19]">
                Dashboard Overview
              </h1>
              <p className="text-sm text-slate-500">
                Live summary of courses, events, leads, and editable verified statistics.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Enquiries', val: overview.counts.submissions },
                { label: 'New / Unread Leads', val: overview.counts.newSubmissions },
                { label: 'Active Courses', val: overview.counts.courses },
                { label: 'Events & Workshops', val: overview.counts.events },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase text-slate-500">{card.label}</p>
                  <p className="font-heading font-extrabold text-3xl text-[#070D19] mt-1">
                    {card.val}
                  </p>
                </div>
              ))}
            </div>

            <form
              onSubmit={saveSettings}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-heading font-bold text-lg text-[#070D19]">
                    Editable Company Statistics &amp; Contact Info
                  </h2>
                  <p className="text-xs text-slate-500">
                    Publish only verified statistics; updates reflect immediately on the Homepage.
                  </p>
                </div>
                <button type="submit" className="btn-aeline-primary text-xs py-2 px-4">
                  <Save className="w-4 h-4" /> Save Settings
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { key: 'students_trained', label: 'Students Trained' },
                  { key: 'technical_sessions', label: 'Technical Sessions' },
                  { key: 'projects_delivered', label: 'Projects Delivered' },
                  { key: 'technology_courses', label: 'Technology Courses' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-[#070D19] mb-1">
                      {f.label}
                    </label>
                    <input
                      type="number"
                      value={settingsForm[f.key] || ''}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [f.key]: e.target.value })
                      }
                      className="aeline-input h-10"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'stats_label', label: 'Stats Verification Caption' },
                  { key: 'contact_email', label: 'Contact Email' },
                  { key: 'contact_phone', label: 'Contact Phone' },
                  { key: 'whatsapp_number', label: 'WhatsApp Number (digits only)' },
                  { key: 'office_address', label: 'Office Address' },
                  { key: 'office_hours', label: 'Office Hours' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-[#070D19] mb-1">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={settingsForm[f.key] || ''}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [f.key]: e.target.value })
                      }
                      className="aeline-input h-10"
                    />
                  </div>
                ))}
              </div>
            </form>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-2xl text-[#070D19]">
              Enquiries, Enrollments &amp; Quote Requests ({submissions.length})
            </h1>
            <div className="space-y-3">
              {submissions.map((s) => (
                <div
                  key={s.id}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-[#072756] text-white px-2.5 py-0.5 rounded-full">
                        {s.reference_id}
                      </span>
                      <span className="text-xs font-semibold uppercase bg-[#EFF6FF] text-[#008CFF] px-2.5 py-0.5 rounded-full">
                        {s.type.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-slate-500">{s.created_at}</span>
                    </div>
                    <h4 className="font-heading font-bold text-base text-[#070D19]">
                      {s.subject} — <span className="text-[#008CFF]">{s.name}</span>
                    </h4>
                    <p className="text-xs text-slate-500">
                      {s.email} • {s.phone} {s.college_or_company ? `• ${s.college_or_company}` : ''}
                    </p>
                    {s.details && Object.keys(s.details).length > 0 && (
                      <p className="text-xs text-[#070D19] bg-[#F7F9FC] p-2.5 rounded-xl">
                        {JSON.stringify(s.details)}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={s.status}
                      onChange={(e) => updateSubmissionStatus(s.id, e.target.value)}
                      className="h-9 px-3 bg-[#F7F9FC] border border-slate-200 text-[#070D19] text-xs font-semibold rounded-full"
                    >
                      <option>New</option>
                      <option>Contacted</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteSubmission(s.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {submissions.length === 0 && (
                <div className="bg-white p-8 text-center text-sm text-slate-500 rounded-2xl">
                  No form submissions yet.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-2xl text-[#070D19]">
              Manage Courses ({courses.length})
            </h1>
            <form
              onSubmit={createCourse}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <input
                required
                placeholder="Course Title *"
                value={newCourse.title}
                onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Category *"
                value={newCourse.category}
                onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Duration *"
                value={newCourse.duration}
                onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Level *"
                value={newCourse.level}
                onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Format *"
                value={newCourse.format}
                onChange={(e) => setNewCourse({ ...newCourse, format: e.target.value })}
                className="aeline-input h-10"
              />
              <select
                value={newCourse.image_theme}
                onChange={(e) => setNewCourse({ ...newCourse, image_theme: e.target.value })}
                className="aeline-input h-10"
              >
                <option value="python">Image: Python</option>
                <option value="java">Image: Java</option>
                <option value="cpp">Image: C / C++</option>
                <option value="fullstack">Image: Full Stack</option>
                <option value="mern">Image: MERN Stack</option>
                <option value="flutter">Image: Flutter</option>
                <option value="figma">Image: UI/UX Figma</option>
                <option value="analytics">Image: Data Analytics</option>
                <option value="powerbi">Image: Power BI</option>
                <option value="sql">Image: SQL &amp; DB</option>
                <option value="aiml">Image: AI &amp; ML</option>
                <option value="genai">Image: Generative AI</option>
                <option value="web">Image: Web Development</option>
              </select>
              <textarea
                required
                placeholder="Course Description *"
                value={newCourse.description}
                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                className="sm:col-span-2 p-3 bg-[#F7F9FC] border border-slate-200 text-sm rounded-xl"
                rows={2}
              />
              <button type="submit" className="btn-aeline-primary text-xs">
                <Plus className="w-4 h-4" /> Add Course
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((c) => (
                <div
                  key={c.id}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-[#008CFF]">
                      {c.category} • {c.duration} • {c.level}
                    </span>
                    <h4 className="font-heading font-bold text-base text-[#070D19]">{c.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{c.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCoursePopular(c)}
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        c.popular ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {c.popular ? 'Popular ★' : 'Standard'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCourse(c.id)}
                      className="text-rose-600 p-1.5 hover:bg-rose-50 rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-2xl text-[#070D19]">
              Manage Webinars &amp; Workshops ({events.length})
            </h1>
            <form
              onSubmit={createEvent}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <select
                value={newEvent.type}
                onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                className="aeline-input h-10"
              >
                <option value="webinar">Webinar</option>
                <option value="workshop">Workshop</option>
              </select>
              <input
                required
                placeholder="Event Title *"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Category *"
                value={newEvent.category}
                onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Date & Time *"
                value={newEvent.date_time}
                onChange={(e) => setNewEvent({ ...newEvent, date_time: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Speaker Name *"
                value={newEvent.speaker_name}
                onChange={(e) => setNewEvent({ ...newEvent, speaker_name: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Price (Free / ₹499) *"
                value={newEvent.price}
                onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
                className="aeline-input h-10"
              />
              <textarea
                required
                placeholder="Event Description *"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                className="sm:col-span-2 p-3 bg-[#F7F9FC] border border-slate-200 text-sm rounded-xl"
                rows={2}
              />
              <button type="submit" className="btn-aeline-primary text-xs">
                <Plus className="w-4 h-4" /> Add Event
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-[#008CFF]">
                      {ev.type} • {ev.date_time} • {ev.mode}
                    </span>
                    <h4 className="font-heading font-bold text-base text-[#070D19]">{ev.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Speaker: {ev.speaker_name} • {ev.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEvent(ev.id)}
                    className="text-rose-600 p-1.5 hover:bg-rose-50 rounded-full"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-2xl text-[#070D19]">
              Manage Portfolio Projects ({projects.length})
            </h1>
            <form
              onSubmit={createProject}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <input
                required
                placeholder="Project Title *"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Category *"
                value={newProject.category}
                onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Client / Domain *"
                value={newProject.client_or_domain}
                onChange={(e) => setNewProject({ ...newProject, client_or_domain: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                placeholder="Tech Stack (comma separated)"
                value={newProject.tech_stack}
                onChange={(e) => setNewProject({ ...newProject, tech_stack: e.target.value })}
                className="aeline-input h-10 sm:col-span-2"
              />
              <input
                placeholder="Delivered Outcome"
                value={newProject.outcomes}
                onChange={(e) => setNewProject({ ...newProject, outcomes: e.target.value })}
                className="aeline-input h-10"
              />
              <textarea
                required
                placeholder="Project Description *"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="sm:col-span-2 p-3 bg-[#F7F9FC] border border-slate-200 text-sm rounded-xl"
                rows={2}
              />
              <button type="submit" className="btn-aeline-primary text-xs">
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-[#008CFF]">
                      {p.category} • {p.client_or_domain}
                    </span>
                    <h4 className="font-heading font-bold text-base text-[#070D19]">{p.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{p.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    className="text-rose-600 p-1.5 hover:bg-rose-50 rounded-full"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-heading font-bold text-2xl text-[#070D19]">
                Testimonials Management ({testimonials.length})
              </h1>
              <p className="text-xs text-slate-500">
                Only verified &amp; published testimonials appear on the public website.
              </p>
            </div>

            <form
              onSubmit={createTestimonial}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <input
                required
                placeholder="Name *"
                value={newTestimonial.name}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="Role *"
                value={newTestimonial.role}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                className="aeline-input h-10"
              />
              <input
                required
                placeholder="College / Company *"
                value={newTestimonial.company_or_college}
                onChange={(e) =>
                  setNewTestimonial({ ...newTestimonial, company_or_college: e.target.value })
                }
                className="aeline-input h-10"
              />
              <textarea
                required
                placeholder="Authentic Feedback Quote *"
                value={newTestimonial.quote}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                className="sm:col-span-2 p-3 bg-[#F7F9FC] border border-slate-200 text-sm rounded-xl"
                rows={2}
              />
              <button type="submit" className="btn-aeline-primary text-xs">
                <Plus className="w-4 h-4" /> Add Verified Review
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <h4 className="font-heading font-bold text-base text-[#070D19]">
                      {t.name} <span className="text-xs text-[#008CFF]">({t.role})</span>
                    </h4>
                    <p className="text-xs text-slate-500 mb-2">{t.company_or_college}</p>
                    <p className="text-sm text-slate-600">&quot;{t.quote}&quot;</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleTestimonialPublish(t)}
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        t.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {t.published ? 'Published' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTestimonial(t.id)}
                      className="text-rose-600 p-1.5 hover:bg-rose-50 rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-heading font-bold text-xl text-[#070D19] mb-3">
                Email Notification Log ({notifications.length})
              </h2>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#070D19]">{n.submission_ref}</span>{' '}
                      • <strong>{n.subject}</strong> → {n.recipient}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#EFF6FF] font-semibold text-[#008CFF]">
                      {n.delivery_status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading font-bold text-xl text-[#070D19] mb-3">
                Newsletter Subscribers ({subscribers.length})
              </h2>
              <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex flex-wrap gap-2">
                {subscribers.map((sub) => (
                  <span
                    key={sub.id}
                    className="px-3.5 py-1.5 bg-[#EFF6FF] text-[#072756] text-xs font-semibold rounded-full"
                  >
                    {sub.email}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
