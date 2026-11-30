import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { db, initDb, getSettingsMap, safeJsonParse } from './db.js';
import { verifyPassword, signToken, verifyToken, requireAdmin } from './auth.js';
import { dispatchNotification } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

initDb();

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function isValidPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

function formatCourse(row) {
  if (!row) return null;
  return {
    ...row,
    popular: Boolean(row.popular),
    syllabus: safeJsonParse(row.syllabus_json, []),
    outcomes: safeJsonParse(row.outcomes_json, []),
  };
}

function formatEvent(row) {
  if (!row) return null;
  return {
    ...row,
    topics: safeJsonParse(row.topics_json, []),
  };
}

function formatProject(row) {
  if (!row) return null;
  return {
    ...row,
    featured: Boolean(row.featured),
    tech_stack: safeJsonParse(row.tech_stack_json, []),
  };
}

function formatSubmission(row) {
  if (!row) return null;
  return {
    ...row,
    details: safeJsonParse(row.details_json, {}),
  };
}

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Coding2Projects API', timestamp: new Date().toISOString() });
});

// Public Aggregated Site Data
app.get('/api/site-data', (_req, res) => {
  const settings = getSettingsMap();
  const popularCourses = db
    .prepare('SELECT * FROM courses WHERE popular = 1 ORDER BY id ASC LIMIT 6')
    .all()
    .map(formatCourse);
  const allCoursesCount = db.prepare('SELECT COUNT(*) AS count FROM courses').get().count;
  const upcomingEvents = db
    .prepare('SELECT * FROM events ORDER BY id ASC LIMIT 6')
    .all()
    .map(formatEvent);
  const featuredProjects = db
    .prepare('SELECT * FROM projects WHERE featured = 1 ORDER BY id ASC LIMIT 6')
    .all()
    .map(formatProject);
  const testimonials = db
    .prepare('SELECT * FROM testimonials WHERE published = 1 AND verified = 1 ORDER BY id DESC')
    .all();

  res.json({
    settings,
    stats: {
      students_trained: Number(settings.students_trained || 500),
      technical_sessions: Number(settings.technical_sessions || 50),
      projects_delivered: Number(settings.projects_delivered || 100),
      technology_courses: Number(settings.technology_courses || 20),
      stats_label: settings.stats_label || '',
    },
    popularCourses,
    totalCourses: allCoursesCount,
    upcomingEvents,
    featuredProjects,
    testimonials,
  });
});

// Public Courses
app.get('/api/courses', (req, res) => {
  const { search = '', category = '', level = '' } = req.query;
  let rows = db.prepare('SELECT * FROM courses ORDER BY popular DESC, id ASC').all().map(formatCourse);

  if (category && category !== 'All') {
    rows = rows.filter((c) => c.category.toLowerCase() === String(category).toLowerCase());
  }
  if (level && level !== 'All') {
    rows = rows.filter((c) => c.level.toLowerCase().includes(String(level).toLowerCase()));
  }
  if (search) {
    const q = String(search).toLowerCase();
    rows = rows.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }
  res.json({ courses: rows });
});

// Public Events (Webinars & Workshops)
app.get('/api/events', (req, res) => {
  const { type = '', search = '', mode = '' } = req.query;
  let rows = db.prepare('SELECT * FROM events ORDER BY id ASC').all().map(formatEvent);

  if (type && type !== 'all') {
    rows = rows.filter((e) => e.type === String(type).toLowerCase());
  }
  if (mode && mode !== 'All') {
    rows = rows.filter((e) => e.mode.toLowerCase() === String(mode).toLowerCase());
  }
  if (search) {
    const q = String(search).toLowerCase();
    rows = rows.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.speaker_name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
    );
  }
  res.json({ events: rows });
});

// Public Portfolio Projects
app.get('/api/projects', (req, res) => {
  const { category = '', search = '' } = req.query;
  let rows = db.prepare('SELECT * FROM projects ORDER BY featured DESC, id ASC').all().map(formatProject);

  if (category && category !== 'All') {
    rows = rows.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (search) {
    const q = String(search).toLowerCase();
    rows = rows.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech_stack.some((t) => t.toLowerCase().includes(q))
    );
  }
  res.json({ projects: rows });
});

// Public Testimonials
app.get('/api/testimonials', (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM testimonials WHERE published = 1 AND verified = 1 ORDER BY id DESC')
    .all();
  res.json({ testimonials: rows });
});

// Public Submissions (Enrollments, Event Registrations, Project Enquiries, Quotes, Contacts)
const ALLOWED_SUBMISSION_TYPES = new Set([
  'course_enrollment',
  'event_registration',
  'project_enquiry',
  'quote',
  'contact',
]);

app.post('/api/submissions', async (req, res) => {
  try {
    const {
      type,
      name,
      email,
      phone,
      college_or_company = '',
      subject = '',
      service_or_item_id = '',
      service_or_item_name = '',
      details = {},
    } = req.body || {};

    if (!ALLOWED_SUBMISSION_TYPES.has(type)) {
      return res.status(400).json({ error: 'Invalid submission type specified.' });
    }
    if (!String(name || '').trim() || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!isValidPhone(phone)) {
      return res.status(400).json({ error: 'Please enter a valid phone / WhatsApp number (8-15 digits).' });
    }

    const cleanSubject = String(subject || service_or_item_name || type).trim();
    if (!cleanSubject) {
      return res.status(400).json({ error: 'Please provide a subject or selected service.' });
    }

    const refId = `C2P-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    db.prepare(
      `INSERT INTO submissions (
        reference_id, type, name, email, phone, college_or_company, subject,
        service_or_item_id, service_or_item_name, details_json, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`
    ).run(
      refId,
      type,
      String(name).trim(),
      String(email).trim().toLowerCase(),
      String(phone).trim(),
      String(college_or_company || '').trim(),
      cleanSubject,
      String(service_or_item_id || ''),
      String(service_or_item_name || ''),
      JSON.stringify(details || {})
    );

    const settings = getSettingsMap();
    const notifyBody = [
      `New ${type.replace('_', ' ').toUpperCase()} received on Coding2Projects`,
      `Reference ID: ${refId}`,
      `Name: ${String(name).trim()}`,
      `Email: ${String(email).trim()}`,
      `Phone: ${String(phone).trim()}`,
      `College/Company: ${String(college_or_company || 'N/A')}`,
      `Subject / Item: ${cleanSubject}`,
      `Details: ${JSON.stringify(details || {}, null, 2)}`,
    ].join('\n');

    const notificationResult = await dispatchNotification(db, {
      submissionRef: refId,
      recipient: settings.contact_email,
      subject: `[Coding2Projects ${refId}] ${cleanSubject}`,
      body: notifyBody,
    });

    const whatsappNum = settings.whatsapp_number || '917397730585';
    const waText = encodeURIComponent(
      `Hello Coding2Projects Team! I just submitted a request (Ref: ${refId}) for "${cleanSubject}". My name is ${String(name).trim()}.`
    );

    res.status(201).json({
      ok: true,
      referenceId: refId,
      notificationStatus: notificationResult.deliveryStatus,
      whatsappUrl: `https://wa.me/${whatsappNum}?text=${waText}`,
      message: `Thank you, ${String(name).trim()}! Your request has been recorded under Reference ${refId}.`,
    });
  } catch (err) {
    console.error('Submission error:', err);
    res.status(500).json({ error: 'Unable to save submission. Please try again.' });
  }
});

// Newsletter Subscription
app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const existing = db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email);
  if (existing) {
    return res.json({ ok: true, alreadySubscribed: true, message: 'You are already subscribed to Coding2Projects updates.' });
  }

  db.prepare('INSERT INTO newsletter_subscribers (email) VALUES (?)').run(email);
  res.status(201).json({ ok: true, message: 'Subscribed! You will receive upcoming webinar and course updates.' });
});

// Auth Endpoints
app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = signToken({ id: user.id, email: user.email, name: user.name, role: user.role });
  res.json({
    ok: true,
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Not authenticated.' });
  }
  res.json({ user: decoded });
});

// ==================== ADMIN ROUTES ====================

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const counts = {
    courses: db.prepare('SELECT COUNT(*) AS count FROM courses').get().count,
    events: db.prepare('SELECT COUNT(*) AS count FROM events').get().count,
    projects: db.prepare('SELECT COUNT(*) AS count FROM projects').get().count,
    testimonials: db.prepare('SELECT COUNT(*) AS count FROM testimonials').get().count,
    submissions: db.prepare('SELECT COUNT(*) AS count FROM submissions').get().count,
    newSubmissions: db.prepare("SELECT COUNT(*) AS count FROM submissions WHERE status = 'New'").get().count,
    subscribers: db.prepare('SELECT COUNT(*) AS count FROM newsletter_subscribers').get().count,
    notifications: db.prepare('SELECT COUNT(*) AS count FROM email_notifications').get().count,
  };

  const recentSubmissions = db
    .prepare('SELECT * FROM submissions ORDER BY id DESC LIMIT 10')
    .all()
    .map(formatSubmission);

  res.json({ counts, settings: getSettingsMap(), recentSubmissions });
});

app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const allowedKeys = [
    'students_trained',
    'technical_sessions',
    'projects_delivered',
    'technology_courses',
    'stats_label',
    'contact_email',
    'contact_phone',
    'whatsapp_number',
    'office_address',
    'office_hours',
  ];

  const upsert = db.prepare(
    'INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  );
  for (const key of allowedKeys) {
    if (req.body?.[key] !== undefined) {
      upsert.run(key, String(req.body[key]).trim());
    }
  }
  res.json({ ok: true, settings: getSettingsMap() });
});

// Admin Courses CRUD
app.get('/api/admin/courses', requireAdmin, (_req, res) => {
  res.json({ courses: db.prepare('SELECT * FROM courses ORDER BY id DESC').all().map(formatCourse) });
});

app.post('/api/admin/courses', requireAdmin, (req, res) => {
  const { title, category, duration, level, format, price = 'Contact for Details', description, syllabus = [], outcomes = [], badge = '', popular = false, image_theme = 'web' } = req.body || {};
  if (!title || !category || !duration || !level || !format || !description) {
    return res.status(400).json({ error: 'All required course fields must be filled.' });
  }
  const baseSlug = slugify(title);
  const exists = db.prepare('SELECT id FROM courses WHERE slug = ?').get(baseSlug);
  const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const result = db.prepare(`
    INSERT INTO courses (slug, title, category, duration, level, format, price, description, syllabus_json, outcomes_json, badge, popular, image_theme)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    String(title).trim(),
    String(category).trim(),
    String(duration).trim(),
    String(level).trim(),
    String(format).trim(),
    String(price).trim(),
    String(description).trim(),
    JSON.stringify(Array.isArray(syllabus) ? syllabus : String(syllabus).split(',').map((s) => s.trim()).filter(Boolean)),
    JSON.stringify(Array.isArray(outcomes) ? outcomes : String(outcomes).split(',').map((s) => s.trim()).filter(Boolean)),
    String(badge || '').trim(),
    popular ? 1 : 0,
    String(image_theme || 'code').trim()
  );

  const created = formatCourse(db.prepare('SELECT * FROM courses WHERE id = ?').get(result.lastInsertRowid));
  res.status(201).json({ ok: true, course: created });
});

app.put('/api/admin/courses/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM courses WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Course not found.' });

  const { title, category, duration, level, format, price, description, syllabus, outcomes, badge, popular, image_theme } = req.body || {};
  db.prepare(`
    UPDATE courses SET title = ?, category = ?, duration = ?, level = ?, format = ?, price = ?, description = ?,
    syllabus_json = ?, outcomes_json = ?, badge = ?, popular = ?, image_theme = ? WHERE id = ?
  `).run(
    String(title ?? existing.title).trim(),
    String(category ?? existing.category).trim(),
    String(duration ?? existing.duration).trim(),
    String(level ?? existing.level).trim(),
    String(format ?? existing.format).trim(),
    String(price ?? existing.price).trim(),
    String(description ?? existing.description).trim(),
    syllabus !== undefined
      ? JSON.stringify(Array.isArray(syllabus) ? syllabus : String(syllabus).split(',').map((s) => s.trim()).filter(Boolean))
      : existing.syllabus_json,
    outcomes !== undefined
      ? JSON.stringify(Array.isArray(outcomes) ? outcomes : String(outcomes).split(',').map((s) => s.trim()).filter(Boolean))
      : existing.outcomes_json,
    String(badge ?? existing.badge).trim(),
    popular !== undefined ? (popular ? 1 : 0) : existing.popular,
    String(image_theme ?? existing.image_theme).trim(),
    id
  );

  res.json({ ok: true, course: formatCourse(db.prepare('SELECT * FROM courses WHERE id = ?').get(id)) });
});

app.delete('/api/admin/courses/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM courses WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Admin Events CRUD
app.get('/api/admin/events', requireAdmin, (_req, res) => {
  res.json({ events: db.prepare('SELECT * FROM events ORDER BY id DESC').all().map(formatEvent) });
});

app.post('/api/admin/events', requireAdmin, (req, res) => {
  const { type, title, category, date_time, duration_label, speaker_name, speaker_role, mode, fee_type = 'Free', price = 'Free', status = 'Open', recording_url = '', description, topics = [] } = req.body || {};
  if (!type || !title || !category || !date_time || !speaker_name || !mode || !description) {
    return res.status(400).json({ error: 'All required event fields must be filled.' });
  }
  const baseSlug = slugify(title);
  const exists = db.prepare('SELECT id FROM events WHERE slug = ?').get(baseSlug);
  const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const result = db.prepare(`
    INSERT INTO events (slug, type, title, category, date_time, duration_label, speaker_name, speaker_role, mode, fee_type, price, status, recording_url, description, topics_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    type === 'workshop' ? 'workshop' : 'webinar',
    String(title).trim(),
    String(category).trim(),
    String(date_time).trim(),
    String(duration_label || '90 Mins').trim(),
    String(speaker_name).trim(),
    String(speaker_role || 'Technical Mentor').trim(),
    String(mode).trim(),
    String(fee_type).trim(),
    String(price).trim(),
    String(status).trim(),
    String(recording_url || '').trim(),
    String(description).trim(),
    JSON.stringify(Array.isArray(topics) ? topics : String(topics).split(',').map((s) => s.trim()).filter(Boolean))
  );

  res.status(201).json({ ok: true, event: formatEvent(db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid)) });
});

app.put('/api/admin/events/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM events WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Event not found.' });

  const b = req.body || {};
  db.prepare(`
    UPDATE events SET type = ?, title = ?, category = ?, date_time = ?, duration_label = ?, speaker_name = ?,
    speaker_role = ?, mode = ?, fee_type = ?, price = ?, status = ?, recording_url = ?, description = ?, topics_json = ?
    WHERE id = ?
  `).run(
    b.type ?? existing.type,
    String(b.title ?? existing.title).trim(),
    String(b.category ?? existing.category).trim(),
    String(b.date_time ?? existing.date_time).trim(),
    String(b.duration_label ?? existing.duration_label).trim(),
    String(b.speaker_name ?? existing.speaker_name).trim(),
    String(b.speaker_role ?? existing.speaker_role).trim(),
    String(b.mode ?? existing.mode).trim(),
    String(b.fee_type ?? existing.fee_type).trim(),
    String(b.price ?? existing.price).trim(),
    String(b.status ?? existing.status).trim(),
    String(b.recording_url ?? existing.recording_url).trim(),
    String(b.description ?? existing.description).trim(),
    b.topics !== undefined
      ? JSON.stringify(Array.isArray(b.topics) ? b.topics : String(b.topics).split(',').map((s) => s.trim()).filter(Boolean))
      : existing.topics_json,
    id
  );
  res.json({ ok: true, event: formatEvent(db.prepare('SELECT * FROM events WHERE id = ?').get(id)) });
});

app.delete('/api/admin/events/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM events WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Admin Projects CRUD
app.get('/api/admin/projects', requireAdmin, (_req, res) => {
  res.json({ projects: db.prepare('SELECT * FROM projects ORDER BY id DESC').all().map(formatProject) });
});

app.post('/api/admin/projects', requireAdmin, (req, res) => {
  const { title, category, client_or_domain, tech_stack = [], description, outcomes = '', demo_url = '', featured = true, image_theme = 'web' } = req.body || {};
  if (!title || !category || !client_or_domain || !description) {
    return res.status(400).json({ error: 'All required project fields must be filled.' });
  }
  const baseSlug = slugify(title);
  const exists = db.prepare('SELECT id FROM projects WHERE slug = ?').get(baseSlug);
  const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const result = db.prepare(`
    INSERT INTO projects (slug, title, category, client_or_domain, tech_stack_json, description, outcomes, demo_url, featured, image_theme)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    String(title).trim(),
    String(category).trim(),
    String(client_or_domain).trim(),
    JSON.stringify(Array.isArray(tech_stack) ? tech_stack : String(tech_stack).split(',').map((s) => s.trim()).filter(Boolean)),
    String(description).trim(),
    String(outcomes || '').trim(),
    String(demo_url || '').trim(),
    featured ? 1 : 0,
    String(image_theme || 'web').trim()
  );

  res.status(201).json({ ok: true, project: formatProject(db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid)) });
});

app.put('/api/admin/projects/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Project not found.' });

  const b = req.body || {};
  db.prepare(`
    UPDATE projects SET title = ?, category = ?, client_or_domain = ?, tech_stack_json = ?, description = ?, outcomes = ?, demo_url = ?, featured = ?, image_theme = ?
    WHERE id = ?
  `).run(
    String(b.title ?? existing.title).trim(),
    String(b.category ?? existing.category).trim(),
    String(b.client_or_domain ?? existing.client_or_domain).trim(),
    b.tech_stack !== undefined
      ? JSON.stringify(Array.isArray(b.tech_stack) ? b.tech_stack : String(b.tech_stack).split(',').map((s) => s.trim()).filter(Boolean))
      : existing.tech_stack_json,
    String(b.description ?? existing.description).trim(),
    String(b.outcomes ?? existing.outcomes).trim(),
    String(b.demo_url ?? existing.demo_url).trim(),
    b.featured !== undefined ? (b.featured ? 1 : 0) : existing.featured,
    String(b.image_theme ?? existing.image_theme).trim(),
    id
  );
  res.json({ ok: true, project: formatProject(db.prepare('SELECT * FROM projects WHERE id = ?').get(id)) });
});

app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Admin Testimonials CRUD
app.get('/api/admin/testimonials', requireAdmin, (_req, res) => {
  res.json({ testimonials: db.prepare('SELECT * FROM testimonials ORDER BY id DESC').all() });
});

app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
  const { name, role, company_or_college, category = 'Student', rating = 5, quote, verified = true, published = true } = req.body || {};
  if (!name || !role || !company_or_college || !quote) {
    return res.status(400).json({ error: 'Name, role, organization, and quote are required.' });
  }
  const result = db.prepare(`
    INSERT INTO testimonials (name, role, company_or_college, category, rating, quote, verified, published)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    String(name).trim(),
    String(role).trim(),
    String(company_or_college).trim(),
    String(category).trim(),
    Math.min(5, Math.max(1, Number(rating) || 5)),
    String(quote).trim(),
    verified ? 1 : 0,
    published ? 1 : 0
  );
  res.status(201).json({ ok: true, testimonial: db.prepare('SELECT * FROM testimonials WHERE id = ?').get(result.lastInsertRowid) });
});

app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Testimonial not found.' });
  const b = req.body || {};
  db.prepare(`
    UPDATE testimonials SET name = ?, role = ?, company_or_college = ?, category = ?, rating = ?, quote = ?, verified = ?, published = ?
    WHERE id = ?
  `).run(
    String(b.name ?? existing.name).trim(),
    String(b.role ?? existing.role).trim(),
    String(b.company_or_college ?? existing.company_or_college).trim(),
    String(b.category ?? existing.category).trim(),
    b.rating !== undefined ? Math.min(5, Math.max(1, Number(b.rating) || 5)) : existing.rating,
    String(b.quote ?? existing.quote).trim(),
    b.verified !== undefined ? (b.verified ? 1 : 0) : existing.verified,
    b.published !== undefined ? (b.published ? 1 : 0) : existing.published,
    id
  );
  res.json({ ok: true, testimonial: db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id) });
});

app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Admin Submissions, Subscribers & Notification Logs
app.get('/api/admin/submissions', requireAdmin, (req, res) => {
  const { type = '', status = '' } = req.query;
  let rows = db.prepare('SELECT * FROM submissions ORDER BY id DESC').all().map(formatSubmission);
  if (type && type !== 'all') rows = rows.filter((r) => r.type === type);
  if (status && status !== 'all') rows = rows.filter((r) => r.status === status);
  res.json({ submissions: rows });
});

app.patch('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM submissions WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Submission not found.' });

  const { status, notes } = req.body || {};
  db.prepare('UPDATE submissions SET status = ?, notes = ? WHERE id = ?').run(
    String(status ?? existing.status),
    String(notes ?? existing.notes),
    id
  );
  res.json({ ok: true, submission: formatSubmission(db.prepare('SELECT * FROM submissions WHERE id = ?').get(id)) });
});

app.delete('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM submissions WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

app.get('/api/admin/notifications', requireAdmin, (_req, res) => {
  const notifications = db.prepare('SELECT * FROM email_notifications ORDER BY id DESC LIMIT 100').all();
  const subscribers = db.prepare('SELECT * FROM newsletter_subscribers ORDER BY id DESC').all();
  res.json({ notifications, subscribers });
});

// Production Static Hosting
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Coding2Projects server listening on http://localhost:${PORT}`);
});
