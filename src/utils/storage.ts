import { PortfolioData } from '../types/portfolio';

export const STORAGE_KEY = 'pa_portfolio_data_v1';
export const INTRO_SESSION_KEY = 'pa_intro_seen_v1';
export const OWNER_CRED_KEY = 'pa_owner_cred_v1';
export const OWNER_SESSION_KEY = 'pa_owner_session_v1';

// Generated abstract editorial art assets (strictly non-portrait)
export const EDITORIAL_ASSETS = {
  heroSculpture: '/src/assets/images/editorial_hero_sculpture_1797905097138.jpg',
  aboutForm: '/src/assets/images/editorial_about_form_1797905093890.jpg',
  processStudy: '/src/assets/images/editorial_process_study_1797905097792.jpg',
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
  // Clean unrated areas of exploration derived directly from the owner's brief.
  // No invented skill percentages or proficiency claims.
  skills: [
    {
      id: 'sk_ai_systems',
      name: 'Artificial Intelligence & Systems Thinking',
      category: 'Artificial Intelligence',
      note: 'Exploring applied AI workflows, problem framing, and intelligent software design.',
      order: 0,
    },
    {
      id: 'sk_programming',
      name: 'Software Development & Problem Solving',
      category: 'Programming Languages',
      note: 'Building clear, maintainable logic and experimenting across modern programming foundations.',
      order: 1,
    },
    {
      id: 'sk_web_dev',
      name: 'Modern Web Architecture',
      category: 'Web Development',
      note: 'Crafting responsive, accessible interfaces with strong typography and clean structure.',
      order: 2,
    },
    {
      id: 'sk_creative_dev',
      name: 'Creative Development & Motion',
      category: 'Creative Development',
      note: 'Pairing interaction design, smooth transitions, and editorial composition.',
      order: 3,
    },
    {
      id: 'sk_visual_design',
      name: 'Visual Exploration & Digital Aesthetics',
      category: '3D & Visual Design',
      note: 'Studying contrast, spatial rhythm, and minimal visual storytelling.',
      order: 4,
    },
  ],
  // Strictly empty — zero fabricated projects.
  projects: [],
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
    footerTagline: 'Crafted with curiosity, restraint, and precision.',
    accentColor: '#FF421A',
    themePreset: 'vermilion',
    colorMode: 'dark',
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
    return {
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about ?? {}) },
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      settings: { ...DEFAULT_PORTFOLIO_DATA.settings, ...(parsed.settings ?? {}) },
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
