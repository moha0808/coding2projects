// Central Editable Studio Configuration for Coding2Projects
// Asset slots use stable identifiers so replacement media/3D models can be swapped in one place.

export const STUDIO_CONFIG = {
  brand: {
    name: 'Coding2Projects',
    tagline: 'Technology Made Simple',
    logoAsset: '/logo.jpg',
    disclaimer:
      'Reference-inspired dark 3D studio reconstruction customized for Coding2Projects.',
  },
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Courses', to: '/courses' },
    { label: 'Work', to: '/projects' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Contact', to: '/contact' },
  ],
  hero: {
    eyebrow: 'Coding2Projects • Technology Made Simple',
    headlineLight: 'Transform Your Ideas Into',
    headlineHeavy: 'Real-World Technology.',
    description:
      'Learn industry-ready skills, participate in expert-led workshops, build guided final-year projects, and launch modern websites and mobile applications.',
    primaryCta: { label: 'Explore Services', to: '/online-training' },
    secondaryCta: { label: 'Start Your Project', to: '/quote' },
    scrollCue: 'Scroll to explore',
    assets: {
      spherePatternId: 'hero-brand-pattern',
      orbitGlowId: 'hero-orbit-glow',
    },
  },
  sixServices: [
    {
      id: 'service-01',
      assetId: 'service-01-image',
      image: '/images/studio/service-01-image.svg',
      number: '01',
      title: 'Online Technical Training',
      to: '/online-training',
      summary: 'Live interactive cohorts across 13 job-oriented tracks.',
      features: [
        'Python, Java, C/C++, Full Stack & MERN',
        'Flutter, Figma UI/UX, Power BI, SQL & GenAI',
        'Live recordings, assignments & certificates',
      ],
    },
    {
      id: 'service-02',
      assetId: 'service-02-image',
      image: '/images/studio/service-02-image.svg',
      number: '02',
      title: 'Technical Webinars',
      to: '/webinars',
      summary: 'Expert-led masterclasses on emerging engineering trends.',
      features: [
        'AI, Generative AI, Data Science & Cybersecurity',
        'Cloud Computing, Full Stack & Career Roadmaps',
        'Free/paid seats, replays & e-certificates',
      ],
    },
    {
      id: 'service-03',
      assetId: 'service-03-image',
      image: '/images/studio/service-03-image.svg',
      number: '03',
      title: 'Technical Workshops',
      to: '/workshops',
      summary: 'Practical 1-day, 2-day & 5-day college lab bootcamps.',
      features: [
        'Python, AI/ML, IoT, Power BI & Web labs',
        'Hands-on datasets & real-time mini builds',
        'Custom campus programs & certificates',
      ],
    },
    {
      id: 'service-04',
      assetId: 'service-04-image',
      image: '/images/studio/service-04-image.svg',
      number: '04',
      title: 'Final Year Projects',
      to: '/final-year-projects',
      summary: 'Guided academic project development & viva mentoring.',
      features: [
        '11 domains: AI/ML, GenAI, IoT, Web, Java & Cloud',
        'Architecture, coding walkthrough & testing',
        'Documentation, paper help & viva prep',
      ],
    },
    {
      id: 'service-05',
      assetId: 'service-05-image',
      image: '/images/studio/service-05-image.svg',
      number: '05',
      title: 'Website Development',
      to: '/website-development',
      summary: 'High-speed responsive websites, portals & dashboards.',
      features: [
        'Business, Portfolio, E-Commerce & School sites',
        'Admin dashboards, APIs & SEO optimization',
        'Database modeling, hosting & maintenance',
      ],
    },
    {
      id: 'service-06',
      assetId: 'service-06-image',
      image: '/images/studio/service-06-image.svg',
      number: '06',
      title: 'Mobile Apps & UI/UX',
      to: '/mobile-app-development',
      summary: 'Cross-platform Flutter, Android & iOS product engineering.',
      features: [
        'Booking, Education, Business & E-commerce apps',
        'Figma prototypes & modern design systems',
        'Firebase, REST APIs & store launch prep',
      ],
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Discover & Scope',
      desc: 'Clarify your learning track, final-year domain, workshop syllabus, or software product goals.',
    },
    {
      step: '02',
      title: 'Architect & Design',
      desc: 'Plan clean database schemas, Figma UI flows, and milestone deliverables with zero guesswork.',
    },
    {
      step: '03',
      title: 'Build & Mentor',
      desc: 'Write clean production code alongside live mentor guidance, code reviews, and walkthroughs.',
    },
    {
      step: '04',
      title: 'Test & Deploy',
      desc: 'Verify responsiveness, security, documentation, and deploy confidently to production or viva.',
    },
  ],
  partners: [
    { id: 'partner-01-logo', name: 'React & Next.js', tag: 'Frontend' },
    { id: 'partner-02-logo', name: 'Python & AI/ML', tag: 'Intelligence' },
    { id: 'partner-03-logo', name: 'Node.js & Express', tag: 'Backend' },
    { id: 'partner-04-logo', name: 'Flutter & Firebase', tag: 'Mobile' },
    { id: 'partner-05-logo', name: 'Figma & Design', tag: 'UI / UX' },
    { id: 'partner-06-logo', name: 'Power BI & SQL', tag: 'Analytics' },
  ],
  articles: [
    {
      slug: 'guided-final-year-projects',
      category: 'Academic Mentoring',
      readTime: '4 min read',
      title: 'How to Choose & Defend a Final Year Project With Confidence',
      excerpt:
        'Why understanding system architecture, dataset pipelines, and live code customization matters more than memorizing slides.',
      to: '/final-year-projects',
    },
    {
      slug: 'mern-vs-python-career',
      category: 'Career Roadmap',
      readTime: '5 min read',
      title: 'Full Stack MERN vs Python AI/ML: Picking Your First Engineering Track',
      excerpt:
        'A practical comparison of project portfolios, internship readiness, and skill progression for college students and freshers.',
      to: '/online-training',
    },
    {
      slug: 'flutter-startup-mvp',
      category: 'Software Studio',
      readTime: '3 min read',
      title: 'Launching Affordable Websites & Cross-Platform Apps for Small Businesses',
      excerpt:
        'How Figma prototyping, Firebase backends, and modular React/Flutter components cut delivery time without sacrificing quality.',
      to: '/website-development',
    },
  ],
  faqs: [
    {
      q: 'Are online training sessions live and do students get recordings?',
      a: 'Yes. All Coding2Projects cohorts are live interactive classes with hands-on coding, plus full session recordings and completion certificates.',
    },
    {
      q: 'How does your Final Year Project service uphold academic clarity?',
      a: 'We position it strictly as guided academic project development and mentoring—walking students through architecture, code, testing, and viva defense so they customize and present their own work.',
    },
    {
      q: 'Can colleges book custom 1-day, 2-day, or 5-day technical workshops?',
      a: 'Yes. We deliver tailored hands-on campus workshops across Python, AI/ML, Data Analytics, Power BI, IoT, Cybersecurity, UI/UX, and Full Stack.',
    },
    {
      q: 'What websites and mobile apps do you develop for clients?',
      a: 'We build Business, Portfolio, E-commerce, School & College portals, Admin Dashboards, and Android/iOS/Flutter applications with UI/UX prototyping and deployment.',
    },
  ],
  closing: {
    eyebrow: 'Ready When You Are',
    whiteLine: 'Have an Idea?',
    orangeLine: "Let's Build Something Amazing.",
    subtext:
      'Enroll in a technical cohort, schedule a campus workshop, or request a transparent quote for your website or mobile app.',
  },
  legal: {
    copyright: 'Coding2Projects. Technology Made Simple.',
    location: 'Remote (Based in Tamil Nadu, India)',
  },
};
