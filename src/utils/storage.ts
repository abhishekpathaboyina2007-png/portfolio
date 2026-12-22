import { PortfolioData } from '../types/portfolio';

export const STORAGE_KEY = 'pa_portfolio_data_v1';
export const INTRO_SESSION_KEY = 'pa_intro_seen_v1';
export const OWNER_CRED_KEY = 'pa_owner_cred_v1';
export const OWNER_SESSION_KEY = 'pa_owner_session_v1';

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${relativePath.replace(/^\//, '')}`;
}

// Generated abstract editorial art assets (strictly non-portrait)
export const EDITORIAL_ASSETS = {
  heroSculpture: assetUrl('src/assets/images/pro_white_sculpture_1797947750083.jpg'),
  aboutForm: assetUrl('src/assets/images/pro_white_planes_1797947751299.jpg'),
  processStudy: assetUrl('src/assets/images/pro_white_glass_1797947749987.jpg'),
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'PATHABOYINA ABHISHEK',
    firstLineName: 'PATHABOYINA',
    secondLineName: 'ABHISHEK',
    title: 'AI Engineer & Creative Developer',
    bio: 'An aspiring AI Engineer and Creative Developer exploring the intersection of intelligent systems, software engineering, and expressive digital design.',
    email: 'abhishekpathaboyina2007@gmail.com',
    githubUrl: 'https://github.com/abhishekpathaboyina2007-png',
    linkedinUrl: '',
    location: '',
    profileImage: '',
    availabilityNote: 'Open to meaningful collaborations and new ideas.',
  },
  about: {
    heading: 'BEYOND CODE. BEYOND IMAGINATION.',
    lead: 'An aspiring AI Engineer and Creative Developer passionate about technology, artificial intelligence, programming, and creative digital experiences.',
    paragraphs: [
      'I am interested in exploring the intersection of intelligent systems, software development, and visual creativity — where logical structure meets thoughtful human interaction.',
      'Constantly learning, experimenting, and building from first principles, I focus on transforming raw curiosity and ambitious concepts into clean, purposeful digital work.',
    ],
    philosophy:
      'Good technology should feel quiet, intentional, and deeply crafted. Every line of logic is an opportunity to shape how someone experiences an idea.',
    interests: [
      'Artificial Intelligence',
      'Intelligent Systems',
      'Software Development',
      'Creative Coding',
      'Interactive Visual Design',
      'Emerging Technology',
    ],
  },
  // User's exact self-reported skills and proficiency levels.
  skills: [
    {
      id: 'sk_ai_tools',
      name: 'AI Tools & Prompt Engineering',
      category: 'Artificial Intelligence',
      note: 'Intermediate',
      order: 0,
    },
    {
      id: 'sk_python',
      name: 'Python Programming',
      category: 'Programming Languages',
      note: 'Beginner–Intermediate',
      order: 1,
    },
    {
      id: 'sk_sql',
      name: 'SQL / DBMS',
      category: 'Programming Languages',
      note: 'Beginner–Intermediate',
      order: 2,
    },
    {
      id: 'sk_java',
      name: 'Java Programming',
      category: 'Programming Languages',
      note: 'Beginner',
      order: 3,
    },
    {
      id: 'sk_html_css',
      name: 'HTML & CSS',
      category: 'Web Development',
      note: 'Beginner–Intermediate',
      order: 4,
    },
    {
      id: 'sk_javascript',
      name: 'JavaScript',
      category: 'Web Development',
      note: 'Beginner',
      order: 5,
    },
    {
      id: 'sk_git_github',
      name: 'Git & GitHub',
      category: 'Tools & Cloud',
      note: 'Beginner–Intermediate',
      order: 6,
    },
    {
      id: 'sk_firebase_auth',
      name: 'Firebase Authentication',
      category: 'Tools & Cloud',
      note: 'Learning',
      order: 7,
    },
  ],
  // Verified GitHub repositories supplied by Pathaboyina Abhishek.
  projects: [
    {
      id: 'proj_campus_fest',
      title: 'CampusFest',
      category: 'Full-Stack Web',
      summary:
        'A Flask event portal for college clubs featuring registrations, test payments, QR ticket check-in, analytics, feedback, and digital certificates.',
      description:
        'Built for the NSRIT Launch Pad Hack Fest 2026 problem statement.\n\nIncludes event CRUD with poster uploads, paginated listings with category/date/search filters, capacity-aware registrations (including hackathon team names), Razorpay test integration, venue QR ticket scanning, broadcasts, live analytics, feedback collection, and generated digital certificates.',
      coverImage: '/src/assets/images/proj_campus_fest_1797948594785.jpg',
      galleryImages: [],
      technologies: ['Python', 'Flask'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Campus-Fest',
      featured: true,
      published: true,
      year: '2026',
      order: 0,
      createdAt: '2026-05-07T02:06:40Z',
      updatedAt: '2026-05-07T02:07:08Z',
    },
    {
      id: 'proj_cafeq',
      title: 'CaféQ — Campus Cafeteria',
      category: 'Full-Stack Web',
      summary:
        'Campus cafeteria pre-order system with searchable menus, cart and GST calculation, combo suggestions, eco-mode toggle, and wallet checkout.',
      description:
        'Full-stack cafeteria pre-ordering web app built with Flask, SQLAlchemy, SQLite, and Bootstrap 5.\n\nFeatures demo student and vendor accounts, menu search and category filtering, cart controls with 5% GST calculation, combo recommendations, wallet balance checkout, and an eco-mode banner and toggle.',
      coverImage: '/src/assets/images/proj_cafeq_1797948595160.jpg',
      galleryImages: [],
      technologies: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Bootstrap 5'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/CafeQ---Cafeteria',
      featured: true,
      published: true,
      year: '2026',
      order: 1,
      createdAt: '2026-04-13T08:06:53Z',
      updatedAt: '2026-05-07T02:05:41Z',
    },
    {
      id: 'proj_online_course',
      title: 'Online Course Registration',
      category: 'Full-Stack Web',
      summary:
        'Multi-role academic course registration platform with real-time seat tracking, conflict detection, digital wallet, and admin analytics.',
      description:
        'A full-stack Flask application serving Student, Faculty, and Admin roles.\n\nIncludes concurrency-safe seat management, schedule conflict detection before enrollment, digital wallet top-ups and auto-debits, an 80% refund policy on course drops, email confirmations via Flask-Mail, search and filtering, and department enrollment reports.',
      coverImage: '/src/assets/images/proj_online_course_1797948597187.jpg',
      galleryImages: [],
      technologies: ['Python', 'Flask', 'HTML', 'Flask-Mail'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Online-Course',
      featured: false,
      published: true,
      year: '2026',
      order: 2,
      createdAt: '2026-04-29T10:23:16Z',
      updatedAt: '2026-04-29T10:33:41Z',
    },
    {
      id: 'proj_lib26',
      title: 'LIB-26 Library System',
      category: 'Full-Stack Web',
      summary:
        'Web-based library management application backed by a Python server, HTML templates, and SQLite database.',
      description:
        'Repository structured around a Python backend (app.py), SQLite database (library.db), HTML templates, and static assets for managing library records.',
      coverImage: '/src/assets/images/proj_lib26_1797948594875.jpg',
      galleryImages: [],
      technologies: ['Python', 'HTML', 'SQLite'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/LIB-26',
      featured: false,
      published: true,
      year: '2026',
      order: 3,
      createdAt: '2026-04-05T10:20:06Z',
      updatedAt: '2026-04-09T16:34:41Z',
    },
    {
      id: 'proj_video_library',
      title: 'Video Library',
      category: 'Web Development',
      summary:
        'JavaScript and HTML video library web application featuring a viewer interface and a separate admin panel.',
      description:
        'Browser-based video library project organized with a main public interface (index.html, app.js), an admin dashboard (admin.html, admin.js), and web app icon assets.',
      coverImage: '/src/assets/images/proj_video_library_1797948614066.jpg',
      galleryImages: [],
      technologies: ['JavaScript', 'HTML'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Video-library',
      featured: false,
      published: true,
      year: '2026',
      order: 4,
      createdAt: '2026-11-27T15:50:35Z',
      updatedAt: '2026-11-30T14:12:35Z',
    },
    {
      id: 'proj_artisan_ai',
      title: 'Artisan AI',
      category: 'AI & Creative',
      summary:
        'Linked AI project repository. Details can be expanded here once the repository is publicly visible on GitHub.',
      description:
        'Linked directly to the provided GitHub repository URL. This repository was not publicly readable via the GitHub API during import, so its summary and tech stack can be edited anytime in Owner Studio.',
      coverImage: '/src/assets/images/proj_artisan_ai_1797948612882.jpg',
      galleryImages: [],
      technologies: [],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Artisan-Ai',
      featured: false,
      published: true,
      year: '2026',
      order: 5,
      createdAt: '2026-12-22T06:00:00Z',
      updatedAt: '2026-12-22T06:00:00Z',
    },
    {
      id: 'proj_student_attendance',
      title: 'Student Attendance System',
      category: 'Full-Stack Web',
      summary:
        'Flask and SQLite attendance management portal supporting initial Admin setup and Faculty account registration.',
      description:
        'Web-based student attendance management application built with Flask, SQLite, HTML, and CSS.\n\nIncludes a first-login registration flow to create an Admin account, followed by onboarding for Faculty users.',
      coverImage: '/src/assets/images/proj_student_attendance_1797948614546.jpg',
      galleryImages: [],
      technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Student-attendce',
      featured: false,
      published: true,
      year: '2026',
      order: 6,
      createdAt: '2026-04-14T03:36:27Z',
      updatedAt: '2026-04-14T03:37:08Z',
    },
    {
      id: 'proj_student_tracker',
      title: 'Student Tracker',
      category: 'Python',
      summary:
        'A lightweight Python and HTML web application structured for tracking student records.',
      description:
        'Built around a Python backend (app.py), HTML templates, and a local instance data folder.',
      coverImage: '/src/assets/images/proj_student_tracker_1797948614247.jpg',
      galleryImages: [],
      technologies: ['Python', 'HTML'],
      projectUrl: '',
      githubUrl: 'https://github.com/abhishekpathaboyina2007-png/Student-Tracker',
      featured: false,
      published: true,
      year: '2026',
      order: 7,
      createdAt: '2026-04-12T11:15:18Z',
      updatedAt: '2026-04-12T11:16:08Z',
    },
  ],
  // Strictly empty — zero fabricated employment history or achievements.
  experience: [],
  settings: {
    heroHeadline: 'Building Intelligent Ideas. Creating Digital Experiences.',
    heroIntro:
      'Exploring artificial intelligence, software craftsmanship, and expressive digital form — turning curiosity into purposeful work.',
    ctaLabel: 'Explore My Work',
    contactHeading: "HAVE AN IDEA? LET'S BUILD IT.",
    contactSubtext:
      'Whether you want to talk about artificial intelligence, creative development, or a thoughtful collaboration, feel free to reach out.',
    footerTagline: 'Crafted with clarity, curiosity, and precision.',
    accentColor: '#1B4DFF',
    themePreset: 'cobalt',
    colorMode: 'light',
    isPubliclyVisible: true,
    showProcessSection: true,
    showExperienceSection: true,
    customSocialLinks: [],
  },
  messages: [],
  activity: [],
};

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const mergedSettings = {
      ...DEFAULT_PORTFOLIO_DATA.settings,
      ...(parsed.settings ?? {}),
    };
    const migratedFlagKey = 'pa_pro_white_migrated_v2';
    if (!localStorage.getItem(migratedFlagKey)) {
      localStorage.setItem(migratedFlagKey, '1');
      mergedSettings.colorMode = 'light';
      mergedSettings.themePreset = 'cobalt';
      mergedSettings.accentColor = '#1B4DFF';
    } else {
      mergedSettings.colorMode = 'light';
    }

    let nextSkills = Array.isArray(parsed.skills)
      ? parsed.skills
      : DEFAULT_PORTFOLIO_DATA.skills;
    let nextProjects = Array.isArray(parsed.projects) ? parsed.projects : [];

    // One-time migration to load the owner's real skills & GitHub repositories
    // into existing browser sessions without wiping messages or settings.
    const realContentFlag = 'pa_real_skills_projects_v1';
    if (!localStorage.getItem(realContentFlag)) {
      localStorage.setItem(realContentFlag, '1');
      nextSkills = DEFAULT_PORTFOLIO_DATA.skills;
      const existingUrls = new Set(
        nextProjects.map((p) => (p.githubUrl || '').toLowerCase())
      );
      const missingRepos = DEFAULT_PORTFOLIO_DATA.projects.filter(
        (p) => !existingUrls.has((p.githubUrl || '').toLowerCase())
      );
      nextProjects = [...nextProjects, ...missingRepos].map((p, idx) => ({
        ...p,
        order: idx,
      }));
      const updatedPayload: PortfolioData = {
        profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) },
        about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about ?? {}) },
        skills: nextSkills,
        projects: nextProjects,
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        settings: mergedSettings,
        messages: Array.isArray(parsed.messages) ? parsed.messages : [],
        activity: Array.isArray(parsed.activity) ? parsed.activity : [],
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPayload));
      } catch {
        // Ignore storage quota issues during migration
      }
      return updatedPayload;
    }

    return {
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about ?? {}) },
      skills: nextSkills,
      projects: nextProjects,
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      settings: mergedSettings,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      activity: Array.isArray(parsed.activity) ? parsed.activity : [],
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error && error.name === 'QuotaExceededError'
          ? 'Browser storage is full. Try removing large images or exporting your backup.'
          : 'Could not save changes to browser storage.',
    };
  }
}

export function calculateProfileCompleteness(data: PortfolioData): {
  percent: number;
  missing: string[];
} {
  const checks: Array<{ label: string; done: boolean }> = [
    { label: 'Full name', done: Boolean(data.profile.fullName.trim()) },
    { label: 'Professional title', done: Boolean(data.profile.title.trim()) },
    { label: 'Short biography', done: Boolean(data.profile.bio.trim()) },
    { label: 'Email address', done: Boolean(data.profile.email.trim()) },
    { label: 'GitHub profile URL', done: Boolean(data.profile.githubUrl.trim()) },
    { label: 'Profile photograph', done: Boolean(data.profile.profileImage.trim()) },
    { label: 'LinkedIn profile URL', done: Boolean(data.profile.linkedinUrl.trim()) },
    { label: 'At least one skill', done: data.skills.length > 0 },
    { label: 'At least one published project', done: data.projects.some((p) => p.published) },
    { label: 'About narrative', done: data.about.paragraphs.length > 0 },
  ];

  const completed = checks.filter((c) => c.done).length;
  const missing = checks.filter((c) => !c.done).map((c) => c.label);
  return {
    percent: Math.round((completed / checks.length) * 100),
    missing,
  };
}

export function exportPortfolioJson(data: PortfolioData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `abhishek-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}
