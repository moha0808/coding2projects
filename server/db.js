import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { hashPassword } from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'coding2projects.db');
export const db = new DatabaseSync(dbPath);

export function initDb() {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      duration TEXT NOT NULL,
      level TEXT NOT NULL,
      format TEXT NOT NULL,
      price TEXT NOT NULL,
      description TEXT NOT NULL,
      syllabus_json TEXT NOT NULL DEFAULT '[]',
      outcomes_json TEXT NOT NULL DEFAULT '[]',
      badge TEXT DEFAULT '',
      popular INTEGER NOT NULL DEFAULT 0,
      image_theme TEXT NOT NULL DEFAULT 'code',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK(type IN ('webinar', 'workshop')),
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      date_time TEXT NOT NULL,
      duration_label TEXT NOT NULL,
      speaker_name TEXT NOT NULL,
      speaker_role TEXT NOT NULL,
      mode TEXT NOT NULL,
      fee_type TEXT NOT NULL DEFAULT 'Free',
      price TEXT NOT NULL DEFAULT 'Free',
      status TEXT NOT NULL DEFAULT 'Open',
      recording_url TEXT DEFAULT '',
      description TEXT NOT NULL,
      topics_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      client_or_domain TEXT NOT NULL,
      tech_stack_json TEXT NOT NULL DEFAULT '[]',
      description TEXT NOT NULL,
      outcomes TEXT NOT NULL DEFAULT '',
      demo_url TEXT DEFAULT '',
      featured INTEGER NOT NULL DEFAULT 1,
      image_theme TEXT NOT NULL DEFAULT 'web',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      company_or_college TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Student',
      rating INTEGER NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 1,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_id TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      college_or_company TEXT DEFAULT '',
      subject TEXT NOT NULL,
      service_or_item_id TEXT DEFAULT '',
      service_or_item_name TEXT DEFAULT '',
      details_json TEXT NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'New',
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS email_notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      submission_ref TEXT NOT NULL,
      recipient TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      delivery_status TEXT NOT NULL,
      error_message TEXT DEFAULT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedInitialData();
}

function seedInitialData() {
  const defaultSettings = {
    students_trained: '500',
    technical_sessions: '50',
    projects_delivered: '100',
    technology_courses: '20',
    stats_label: 'Editable Verified Milestones (Manageable via Admin)',
    contact_email: process.env.VITE_CONTACT_EMAIL || 'code2projects100@gmail.com',
    contact_phone: process.env.VITE_CONTACT_PHONE || '+91 73977 30585',
    whatsapp_number: process.env.VITE_WHATSAPP_NUMBER || '917397730585',
    office_address: 'Remote (Based in Tamil Nadu, India)',
    office_hours: 'Mon - Sat : 09.30 AM - 07.30 PM',
  };

  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)'
  );
  for (const [k, v] of Object.entries(defaultSettings)) {
    insertSetting.run(k, String(v));
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@coding2projects.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@C2P2026!';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    db.prepare(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
    ).run('Coding2Projects Admin', adminEmail, hashPassword(adminPassword), 'admin');
  }

  const courseCount = db.prepare('SELECT COUNT(*) AS count FROM courses').get().count;
  if (courseCount === 0) {
    const courses = [
      {
        slug: 'python-programming',
        title: 'Python Programming',
        category: 'Programming',
        duration: '8 Weeks',
        level: 'Beginner to Intermediate',
        format: 'Live Interactive + Recorded',
        price: '₹3,999',
        description:
          'Master Python fundamentals, OOP, file handling, APIs, automation scripts, and problem-solving with real-time mini projects.',
        syllabus: ['Python Syntax & Data Structures', 'Functions, Modules & OOP', 'File Handling & REST APIs', 'Automation & Capstone Project'],
        outcomes: ['Build 4 practical Python projects', 'Interview-ready DSA foundations', 'Verified completion certificate'],
        badge: 'Bestseller',
        popular: 1,
        image_theme: 'python',
      },
      {
        slug: 'java-programming',
        title: 'Java Programming',
        category: 'Programming',
        duration: '10 Weeks',
        level: 'Beginner to Intermediate',
        format: 'Live Interactive + Labs',
        price: '₹4,499',
        description:
          'Learn Core Java, Object-Oriented Design, Collections, JDBC, Exception Handling, and Spring Boot starter foundations.',
        syllabus: ['Core Java & OOP Principles', 'Collections & Streams API', 'Multithreading & JDBC', 'Mini Enterprise App'],
        outcomes: ['Strong OOP & placement prep', 'Database-connected Java project', 'Career mentorship'],
        badge: 'Placement Ready',
        popular: 1,
        image_theme: 'java',
      },
      {
        slug: 'c-and-cpp-programming',
        title: 'C and C++ Programming',
        category: 'Programming',
        duration: '8 Weeks',
        level: 'Beginner',
        format: 'Live Interactive + Assignments',
        price: '₹3,499',
        description:
          'Build rock-solid programming logic with C pointers, memory management, C++ OOP, STL, and foundational Data Structures.',
        syllabus: ['C Fundamentals & Pointers', 'Memory Allocation & Structs', 'C++ Classes, Inheritance & Polymorphism', 'STL & Competitive Coding Prep'],
        outcomes: ['Deep memory & logic mastery', '25+ coding assignments', 'Campus placement readiness'],
        badge: 'Foundation',
        popular: 0,
        image_theme: 'cpp',
      },
      {
        slug: 'full-stack-development',
        title: 'Full Stack Development',
        category: 'Web & App',
        duration: '16 Weeks',
        level: 'Beginner to Advanced',
        format: 'Live Cohort + Capstone',
        price: '₹9,999',
        description:
          'Become a job-ready Full Stack Engineer covering HTML5, CSS3, Tailwind, JavaScript, React, Node.js, SQL/NoSQL, and Cloud Deployment.',
        syllabus: ['Modern Frontend with React & Tailwind', 'Backend APIs with Node & Express', 'PostgreSQL & MongoDB Design', 'Auth, Testing & Cloud Deployment'],
        outcomes: ['3 production-grade portfolio apps', 'Resume & GitHub review', 'Mock technical interviews'],
        badge: 'Most Popular',
        popular: 1,
        image_theme: 'fullstack',
      },
      {
        slug: 'mern-stack-development',
        title: 'MERN Stack Development',
        category: 'Web & App',
        duration: '14 Weeks',
        level: 'Intermediate',
        format: 'Live Interactive + Real Projects',
        price: '₹8,999',
        description:
          'Deep-dive into MongoDB, Express.js, React.js, and Node.js with JWT authentication, state management, REST APIs, and SaaS architecture.',
        syllabus: ['MongoDB Aggregation & Mongoose', 'Express Middleware & JWT Auth', 'React Hooks, Router & State', 'Full SaaS App Deployment'],
        outcomes: ['Deploy live MERN application', 'Payment & API integrations', 'Code review with senior mentors'],
        badge: 'Job Oriented',
        popular: 1,
        image_theme: 'mern',
      },
      {
        slug: 'flutter-app-development',
        title: 'Flutter App Development',
        category: 'Web & App',
        duration: '12 Weeks',
        level: 'Beginner to Intermediate',
        format: 'Live Practical + App Build',
        price: '₹7,499',
        description:
          'Build cross-platform Android & iOS mobile applications from a single Dart codebase using Flutter, REST APIs, and Firebase.',
        syllabus: ['Dart Language & Flutter Widgets', 'Responsive UI & Navigation', 'State Management & REST APIs', 'Firebase Auth, Firestore & Play Store Prep'],
        outcomes: ['Publish-ready Android & iOS app', 'Firebase real-time integration', 'UI animations & clean architecture'],
        badge: 'Mobile Track',
        popular: 1,
        image_theme: 'flutter',
      },
      {
        slug: 'ui-ux-design-with-figma',
        title: 'UI/UX Design with Figma',
        category: 'Design',
        duration: '8 Weeks',
        level: 'Beginner',
        format: 'Live Studio + Portfolio',
        price: '₹4,999',
        description:
          'Design modern SaaS dashboards, mobile apps, wireframes, design systems, and interactive clickable prototypes in Figma.',
        syllabus: ['UX Research & User Flows', 'Wireframing & Visual Hierarchy', 'Figma Auto-Layout & Design Systems', 'Interactive Prototyping & Handoff'],
        outcomes: ['2 complete Behance/Dribbble case studies', 'Reusable Figma component library', 'Developer handoff mastery'],
        badge: 'Creative Tech',
        popular: 0,
        image_theme: 'figma',
      },
      {
        slug: 'data-analytics',
        title: 'Data Analytics',
        category: 'Data & AI',
        duration: '12 Weeks',
        level: 'Beginner to Intermediate',
        format: 'Live Interactive + Case Studies',
        price: '₹6,999',
        description:
          'Transform raw business data into actionable insights using Excel, SQL, Python (Pandas/NumPy), and interactive BI dashboards.',
        syllabus: ['Advanced Excel & Data Cleaning', 'SQL Queries & Business Metrics', 'Python EDA with Pandas & Matplotlib', 'End-to-End Analytics Capstone'],
        outcomes: ['Real-world business datasets', 'Executive insight storytelling', 'Analyst interview preparation'],
        badge: 'High Demand',
        popular: 1,
        image_theme: 'analytics',
      },
      {
        slug: 'power-bi',
        title: 'Power BI',
        category: 'Data & AI',
        duration: '6 Weeks',
        level: 'Beginner to Intermediate',
        format: 'Live Hands-On + Dashboards',
        price: '₹4,299',
        description:
          'Master Power Query, Data Modeling, DAX formulas, KPI scorecards, and interactive enterprise reporting with Microsoft Power BI.',
        syllabus: ['Power Query ETL & Transformations', 'Star Schema Data Modeling', 'DAX Calculations & Time Intelligence', 'Publishing & Row-Level Security'],
        outcomes: ['4 executive BI dashboards', 'DAX formula mastery', 'Portfolio-ready BI reports'],
        badge: 'Fast Track',
        popular: 0,
        image_theme: 'powerbi',
      },
      {
        slug: 'sql-and-database-management',
        title: 'SQL and Database Management',
        category: 'Data & AI',
        duration: '6 Weeks',
        level: 'Beginner',
        format: 'Live Labs + Query Challenges',
        price: '₹3,499',
        description:
          'Learn relational database design, normalization, complex joins, window functions, indexing, and query optimization.',
        syllabus: ['ER Modeling & Normalization', 'Joins, Subqueries & CTEs', 'Window Functions & Aggregations', 'Transactions, Indexing & Performance'],
        outcomes: ['50+ real SQL query challenges', 'Production schema design skills', 'Essential backend & analyst skill'],
        badge: 'Core Skill',
        popular: 0,
        image_theme: 'sql',
      },
      {
        slug: 'artificial-intelligence-and-machine-learning',
        title: 'Artificial Intelligence & Machine Learning',
        category: 'Data & AI',
        duration: '14 Weeks',
        level: 'Intermediate',
        format: 'Live Interactive + Model Deployment',
        price: '₹9,499',
        description:
          'Understand supervised & unsupervised ML, feature engineering, Scikit-Learn, neural network basics, and model deployment APIs.',
        syllabus: ['Math & Python for ML', 'Regression, Classification & Clustering', 'Model Evaluation & Feature Engineering', 'Neural Networks & FastAPI Deployment'],
        outcomes: ['Deploy live ML prediction web apps', 'Strong project portfolio for placements', 'Hands-on Kaggle-style labs'],
        badge: 'Trending',
        popular: 1,
        image_theme: 'aiml',
      },
      {
        slug: 'generative-ai',
        title: 'Generative AI',
        category: 'Data & AI',
        duration: '10 Weeks',
        level: 'Intermediate',
        format: 'Live Build + Prompt & RAG Labs',
        price: '₹8,499',
        description:
          'Build modern LLM applications using prompt engineering, embeddings, RAG pipelines, AI agents, and structured API integrations.',
        syllabus: ['LLM Fundamentals & Prompt Engineering', 'Embeddings & Vector Databases', 'RAG (Retrieval-Augmented Generation)', 'AI Agents & Full-Stack GenAI App'],
        outcomes: ['Build a custom RAG assistant', 'Production API safety & evals', 'Cutting-edge GenAI portfolio'],
        badge: 'New 2026',
        popular: 1,
        image_theme: 'genai',
      },
      {
        slug: 'web-development',
        title: 'Web Development',
        category: 'Web & App',
        duration: '10 Weeks',
        level: 'Beginner',
        format: 'Live Interactive + Projects',
        price: '₹4,999',
        description:
          'Start your web career from scratch with semantic HTML5, modern CSS3, responsive Tailwind layouts, JavaScript ES6+, and Git.',
        syllabus: ['Semantic HTML5 & Responsive CSS3', 'Tailwind CSS & Modern UI Components', 'JavaScript DOM, Fetch & ES6+', 'Git, GitHub & Hosting'],
        outcomes: ['Build 5 responsive websites', 'Clean UI & accessibility basics', 'Ready for React or Freelancing'],
        badge: 'Beginner Friendly',
        popular: 0,
        image_theme: 'web',
      },
    ];

    const insertCourse = db.prepare(`
      INSERT INTO courses (slug, title, category, duration, level, format, price, description, syllabus_json, outcomes_json, badge, popular, image_theme)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const c of courses) {
      insertCourse.run(
        c.slug,
        c.title,
        c.category,
        c.duration,
        c.level,
        c.format,
        c.price,
        c.description,
        JSON.stringify(c.syllabus),
        JSON.stringify(c.outcomes),
        c.badge,
        c.popular,
        c.image_theme
      );
    }
  }

  const eventCount = db.prepare('SELECT COUNT(*) AS count FROM events').get().count;
  if (eventCount === 0) {
    const events = [
      {
        slug: 'generative-ai-rag-webinar',
        type: 'webinar',
        title: 'Building Production Generative AI & RAG Apps',
        category: 'Generative AI',
        date_time: '2026-12-12 • 06:00 PM IST',
        duration_label: '90 Mins Live',
        speaker_name: 'Arjun Krishnan',
        speaker_role: 'Lead AI Architect, Coding2Projects',
        mode: 'Online',
        fee_type: 'Free',
        price: 'Free',
        status: 'Open',
        recording_url: '',
        description:
          'Discover how modern engineering teams build retrieval-augmented generation workflows, evaluate responses, and deploy AI assistants responsibly.',
        topics: ['Generative AI', 'LLM Architecture', 'Career Roadmap'],
      },
      {
        slug: 'fullstack-career-blueprint-webinar',
        type: 'webinar',
        title: 'Full Stack & MERN Roadmap for 2027 Placements',
        category: 'Full Stack Development',
        date_time: '2026-12-19 • 05:00 PM IST',
        duration_label: '2 Hours Live',
        speaker_name: 'Priya Nair',
        speaker_role: 'Senior Full Stack Mentor',
        mode: 'Online',
        fee_type: 'Free',
        price: 'Free',
        status: 'Open',
        recording_url: '',
        description:
          'Learn how students can bridge the gap from college coursework to real-world React, Node.js, and cloud portfolio projects recruiters love.',
        topics: ['Full Stack Development', 'Career Development', 'Portfolio Strategy'],
      },
      {
        slug: 'cybersecurity-cloud-defense-webinar',
        type: 'webinar',
        title: 'Cybersecurity & Cloud Security Essentials for Developers',
        category: 'Cybersecurity',
        date_time: '2026-12-26 • 06:30 PM IST',
        duration_label: '90 Mins Live',
        speaker_name: 'Rohan Deshmukh',
        speaker_role: 'Cloud & Security Consultant',
        mode: 'Online',
        fee_type: 'Paid',
        price: '₹199',
        status: 'Filling Fast',
        recording_url: '',
        description:
          'Practical walkthrough of OWASP Top 10 defenses, API security, authentication hardening, and cloud deployment checklists.',
        topics: ['Cybersecurity', 'Cloud Computing', 'Industry Trends'],
      },
      {
        slug: 'ai-ml-two-day-workshop',
        type: 'workshop',
        title: '2-Day Hands-On AI & Machine Learning Bootcamp',
        category: 'AI & ML Workshop',
        date_time: '2026-12-14 & 15 • 10:00 AM IST',
        duration_label: 'Two-Day Workshop',
        speaker_name: 'Dr. Kavitha Rao & Mentors',
        speaker_role: 'Applied ML Engineering Team',
        mode: 'Hybrid',
        fee_type: 'Paid',
        price: '₹499',
        status: 'Open',
        recording_url: '',
        description:
          'Build, train, evaluate, and deploy an end-to-end machine learning web application in two intensive practical sessions with certificate.',
        topics: ['Python ML Pipeline', 'Model Evaluation', 'Flask/FastAPI Demo'],
      },
      {
        slug: 'python-fullstack-five-day-college-workshop',
        type: 'workshop',
        title: '5-Day College Intensive: Full Stack & UI/UX Lab',
        category: 'Full Stack Development Workshop',
        date_time: '2027-01-05 to 09 • 09:30 AM IST',
        duration_label: 'Five-Day Workshop',
        speaker_name: 'Coding2Projects Faculty Panel',
        speaker_role: 'Institutional Training Team',
        mode: 'Offline',
        fee_type: 'Paid',
        price: 'Campus Program',
        status: 'Open',
        recording_url: '',
        description:
          'Customized 5-day campus workshop covering Figma prototyping, responsive web UI, backend APIs, and team project demo day.',
        topics: ['UI/UX Design', 'Web Development', 'API & Deployment'],
      },
      {
        slug: 'powerbi-data-analytics-one-day-workshop',
        type: 'workshop',
        title: '1-Day Power BI & Data Analytics Sprint',
        category: 'Power BI Workshop',
        date_time: '2026-12-21 • 10:00 AM IST',
        duration_label: 'One-Day Workshop',
        speaker_name: 'Sneha Kulkarni',
        speaker_role: 'BI & Data Analytics Specialist',
        mode: 'Online',
        fee_type: 'Free',
        price: 'Free',
        status: 'Open',
        recording_url: '',
        description:
          'Go from raw CSV datasets to an interactive executive Power BI dashboard in a single focused Saturday hands-on workshop.',
        topics: ['Power Query', 'DAX Basics', 'Interactive Dashboards'],
      },
    ];

    const insertEvent = db.prepare(`
      INSERT INTO events (slug, type, title, category, date_time, duration_label, speaker_name, speaker_role, mode, fee_type, price, status, recording_url, description, topics_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const e of events) {
      insertEvent.run(
        e.slug,
        e.type,
        e.title,
        e.category,
        e.date_time,
        e.duration_label,
        e.speaker_name,
        e.speaker_role,
        e.mode,
        e.fee_type,
        e.price,
        e.status,
        e.recording_url,
        e.description,
        JSON.stringify(e.topics)
      );
    }
  }

  const projectCount = db.prepare('SELECT COUNT(*) AS count FROM projects').get().count;
  if (projectCount === 0) {
    const projects = [
      {
        slug: 'edupulse-lms-portal',
        title: 'EduPulse Learning & Cohort Portal',
        category: 'Web Application',
        client_or_domain: 'EdTech SaaS Platform',
        tech_stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
        description:
          'Interactive learning management portal with live batch schedules, recorded module streaming, assignments, and automated certificate verification.',
        outcomes: 'Reduced manual cohort administration by 65% and streamlined student onboarding.',
        demo_url: '/projects?view=edupulse-lms-portal',
        featured: 1,
        image_theme: 'dashboard',
      },
      {
        slug: 'medicare-booking-flutter-app',
        title: 'MediCare Clinic Booking Mobile App',
        category: 'Mobile App',
        client_or_domain: 'Healthcare Booking (Android & iOS)',
        tech_stack: ['Flutter', 'Firebase', 'REST API', 'Push Notifications'],
        description:
          'Cross-platform patient appointment app featuring real-time doctor slot availability, digital prescriptions, and instant WhatsApp reminders.',
        outcomes: 'Launched on Android & iOS in 6 weeks with 99.8% crash-free sessions.',
        demo_url: '/projects?view=medicare-booking-flutter-app',
        featured: 1,
        image_theme: 'mobile',
      },
      {
        slug: 'smartvision-defect-ai',
        title: 'SmartVision Automated Quality Inspection',
        category: 'AI & ML',
        client_or_domain: 'Final Year Guided Capstone / Deep Learning',
        tech_stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React'],
        description:
          'Computer-vision surface defect classifier with explainable Grad-CAM heatmaps, dataset augmentation pipeline, and live webcam inference dashboard.',
        outcomes: 'Achieved 96.4% validation accuracy with complete viva & IEEE paper documentation.',
        demo_url: '/projects?view=smartvision-defect-ai',
        featured: 1,
        image_theme: 'ai',
      },
      {
        slug: 'urbancart-ecommerce-suite',
        title: 'UrbanCart Multi-Vendor E-Commerce Suite',
        category: 'E-Commerce',
        client_or_domain: 'Retail & D2C Brand',
        tech_stack: ['Next.js / React', 'Express', 'MongoDB', 'Razorpay'],
        description:
          'High-conversion storefront with smart catalog filtering, cart persistence, GST invoice generation, and role-based vendor inventory dashboard.',
        outcomes: 'Sub-1.5s page loads and seamless mobile checkout experience.',
        demo_url: '/projects?view=urbancart-ecommerce-suite',
        featured: 1,
        image_theme: 'ecommerce',
      },
      {
        slug: 'agroiot-smart-irrigation',
        title: 'AgroSense IoT Soil & Irrigation Monitor',
        category: 'IoT & Cloud',
        client_or_domain: 'Academic Smart Agriculture System',
        tech_stack: ['ESP32', 'MQTT', 'Python', 'React', 'InfluxDB'],
        description:
          'Real-time sensor telemetry dashboard tracking soil moisture, temperature, and automated pump relays with weather-aware alerts.',
        outcomes: 'Guided student team from hardware breadboard to cloud dashboard & live demo.',
        demo_url: '/projects?view=agroiot-smart-irrigation',
        featured: 1,
        image_theme: 'iot',
      },
      {
        slug: 'campusconnect-college-erp',
        title: 'CampusConnect College Portal & Attendance ERP',
        category: 'Admin Dashboard',
        client_or_domain: 'Higher Education Institution',
        tech_stack: ['React', 'Tailwind CSS', 'Node.js', 'SQLite/SQL'],
        description:
          'Unified academic portal managing department notices, event registrations, faculty timetables, and placement readiness analytics.',
        outcomes: 'Adopted across 4 departments for centralized student communication.',
        demo_url: '/projects?view=campusconnect-college-erp',
        featured: 1,
        image_theme: 'portal',
      },
    ];

    const insertProject = db.prepare(`
      INSERT INTO projects (slug, title, category, client_or_domain, tech_stack_json, description, outcomes, demo_url, featured, image_theme)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of projects) {
      insertProject.run(
        p.slug,
        p.title,
        p.category,
        p.client_or_domain,
        JSON.stringify(p.tech_stack),
        p.description,
        p.outcomes,
        p.demo_url,
        p.featured,
        p.image_theme
      );
    }
  }

  const testimonialCount = db.prepare('SELECT COUNT(*) AS count FROM testimonials').get().count;
  if (testimonialCount === 0) {
    const testimonials = [
      {
        name: 'Ananya Sharma',
        role: 'Final Year B.Tech CSE Student',
        company_or_college: 'VTU Engineering Batch',
        category: 'Student',
        rating: 5,
        quote:
          'Coding2Projects walked me through every layer of my AI healthcare project—from dataset preprocessing to FastAPI deployment—so I could confidently customize and defend my own viva.',
        verified: 1,
        published: 1,
      },
      {
        name: 'Karthik Reddy',
        role: 'MERN Stack Trainee',
        company_or_college: 'Placed as Junior Software Engineer',
        category: 'Student',
        rating: 5,
        quote:
          'The live coding sessions and weekly doubt-clearing calls turned JavaScript and React concepts into real projects I could showcase directly to interviewers.',
        verified: 1,
        published: 1,
      },
      {
        name: 'Vikram Patel',
        role: 'Founder',
        company_or_college: 'FreshBox Local Retail',
        category: 'Client',
        rating: 5,
        quote:
          'They designed and delivered our responsive business website and order management dashboard on budget and ahead of schedule, with clean code and great support.',
        verified: 1,
        published: 1,
      },
      {
        name: 'Prof. Meenakshi Iyer',
        role: 'Department Workshop Coordinator',
        company_or_college: 'Department of Computer Applications',
        category: 'College',
        rating: 5,
        quote:
          'Our two-day Python and Power BI campus workshop was practical from the very first hour. Every student built a working mini-dashboard by the end of day two.',
        verified: 1,
        published: 1,
      },
    ];

    const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (name, role, company_or_college, category, rating, quote, verified, published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const t of testimonials) {
      insertTestimonial.run(
        t.name,
        t.role,
        t.company_or_college,
        t.category,
        t.rating,
        t.quote,
        t.verified,
        t.published
      );
    }
  }
}

export function getSettingsMap() {
  const rows = db.prepare('SELECT key, value FROM site_settings').all();
  const map = {};
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map;
}

export function safeJsonParse(str, fallback = []) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}
