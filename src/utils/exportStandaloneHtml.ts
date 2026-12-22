import { PortfolioData } from '../types/portfolio';
import { getThemePreset } from './themes';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

/**
 * Exports the entire portfolio as a single pure HTML file (HTML + CSS + Vanilla JS)
 * with zero build step, dark/white mode, all 8 themes, and hidden owner commands.
 */
export function downloadStandaloneHtml(data: PortfolioData): void {
  const preset = getThemePreset(data.settings.themePreset);
  const darkTokens = preset.dark;
  const lightTokens = preset.light;
  const initialMode = data.settings.colorMode || 'dark';
  const payload = escapeJsonForScript({
    ...data,
    // Keep personal messages private in exported public HTML
    messages: [],
    activity: [],
  });

  const html = `<!doctype html>
<html lang="en" data-mode="${escapeHtml(initialMode)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(data.profile.fullName)} — ${escapeHtml(data.profile.title)}</title>
  <meta name="description" content="${escapeHtml(data.settings.heroHeadline)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..600&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root, [data-mode="dark"] {
      --bg: ${darkTokens.bg};
      --bg-alt: ${darkTokens.bgAlt};
      --surface: ${darkTokens.surface};
      --surface-elevated: ${darkTokens.surfaceElevated};
      --footer-bg: ${darkTokens.footerBg};
      --text: ${darkTokens.textPrimary};
      --muted: ${darkTokens.textSecondary};
      --border: ${darkTokens.borderSubtle};
      --border-strong: ${darkTokens.borderStrong};
      --nav-bg: ${darkTokens.navBg};
      --accent: ${data.settings.accentColor || darkTokens.accent};
      --accent-text: ${darkTokens.accentText};
      --font-display: 'Bodoni Moda', Georgia, serif;
      --font-sans: 'Plus Jakarta Sans', -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', monospace;
    }
    [data-mode="light"] {
      --bg: ${lightTokens.bg};
      --bg-alt: ${lightTokens.bgAlt};
      --surface: ${lightTokens.surface};
      --surface-elevated: ${lightTokens.surfaceElevated};
      --footer-bg: ${lightTokens.footerBg};
      --text: ${lightTokens.textPrimary};
      --muted: ${lightTokens.textSecondary};
      --border: ${lightTokens.borderSubtle};
      --border-strong: ${lightTokens.borderStrong};
      --nav-bg: ${lightTokens.navBg};
      --accent: ${lightTokens.accent};
      --accent-text: ${lightTokens.accentText};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; background: var(--bg); color: var(--text); font-family: var(--font-sans); }
    body { background: var(--bg); color: var(--text); line-height: 1.6; overflow-x: clip; transition: background .25s ease, color .25s ease; }
    a { color: inherit; text-decoration: none; }
    button, input, textarea, select { font: inherit; color: inherit; }
    .container { max-width: 1380px; margin: 0 auto; padding: 0 24px; }
    @media (min-width: 768px) { .container { padding: 0 48px; } }
    .font-display { font-family: var(--font-display); }
    .font-mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
    .accent { color: var(--accent); }
    .btn-accent { display: inline-flex; align-items: center; gap: 10px; padding: 14px 28px; background: var(--accent); color: var(--accent-text); border: none; font-size: 13px; font-weight: 600; cursor: pointer; transition: opacity .2s ease; }
    .btn-accent:hover { opacity: .9; }
    .btn-outline { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; background: transparent; color: var(--text); border: 1px solid var(--border-strong); font-size: 12px; cursor: pointer; }
    .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
    header { position: fixed; inset: 0 0 auto 0; z-index: 40; height: 72px; display: flex; align-items: center; background: var(--nav-bg); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
    .nav-inner { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { font-family: var(--font-display); font-size: 24px; background: none; border: none; cursor: pointer; white-space: nowrap; }
    .nav-links { display: none; gap: 28px; font-size: 13px; color: var(--muted); }
    @media (min-width: 768px) { .nav-links { display: flex; } }
    .nav-links a:hover { color: var(--text); }
    .nav-actions { display: flex; align-items: center; gap: 10px; }
    section { padding: 100px 0; border-top: 1px solid var(--border); }
    .hero { min-height: 100svh; border-top: none; display: flex; flex-direction: column; justify-content: center; padding-top: 112px; }
    .hero-grid { display: grid; grid-template-columns: 1fr; gap: 40px; align-items: stretch; }
    @media (min-width: 960px) { .hero-grid { grid-template-columns: 1.7fr 1fr; } }
    .hero h1 { font-family: var(--font-display); font-size: clamp(3rem, 8vw, 7rem); line-height: 0.94; letter-spacing: -0.025em; font-weight: 400; }
    .hero h1 .italic { font-style: italic; color: var(--accent); display: block; margin-top: 4px; }
    .kicker { font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; color: var(--accent); margin-bottom: 20px; display: block; }
    .hero-frame { background: var(--surface); border: 1px solid var(--border); min-height: 320px; display: flex; align-items: flex-end; justify-content: space-between; padding: 28px; overflow: hidden; position: relative; }
    .hero-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .grid-2 { display: grid; grid-template-columns: 1fr; gap: 48px; }
    @media (min-width: 960px) { .grid-2 { grid-template-columns: 1.2fr 1fr; } }
    .section-title { font-family: var(--font-display); font-size: clamp(2.1rem, 4.6vw, 4.2rem); line-height: 1; font-weight: 400; }
    .lead { font-size: 20px; line-height: 1.5; margin-top: 28px; max-width: 48ch; }
    .prose { color: var(--muted); font-size: 15px; line-height: 1.75; margin-top: 18px; max-width: 60ch; }
    .quote { margin-top: 36px; padding: 28px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); font-family: var(--font-display); font-style: italic; font-size: 22px; }
    .list { border-top: 1px solid var(--border); margin-top: 18px; }
    .list-row { display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
    .alt-bg { background: var(--bg-alt); }
    .projects-grid { display: grid; grid-template-columns: 1fr; gap: 36px; margin-top: 48px; }
    @media (min-width: 768px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } }
    .project-card { border-bottom: 1px solid var(--border); padding-bottom: 20px; }
    .project-media { aspect-ratio: 4/3; background: var(--surface); border: 1px solid var(--border); overflow: hidden; display: flex; align-items: flex-end; padding: 20px; margin-bottom: 18px; }
    .project-media img { width: 100%; height: 100%; object-fit: cover; margin: -20px; }
    .empty-box { margin-top: 44px; padding: 64px 36px; background: var(--surface); border: 1px solid var(--border); }
    .process-grid { display: grid; grid-template-columns: 1fr; border: 1px solid var(--border); margin-top: 44px; }
    @media (min-width: 768px) { .process-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .process-grid { grid-template-columns: repeat(4, 1fr); } }
    .process-cell { padding: 32px; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); min-height: 220px; display: flex; flex-direction: column; justify-content: space-between; }
    .process-num { font-family: var(--font-display); font-size: 52px; color: var(--accent); line-height: 1; }
    .form-box { background: var(--surface); border: 1px solid var(--border); padding: 32px; display: grid; gap: 20px; }
    .field label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 8px; }
    .field input, .field textarea, .field select { width: 100%; background: var(--bg); border: 1px solid var(--border-strong); padding: 12px 14px; font-size: 14px; }
    footer { background: var(--footer-bg); border-top: 1px solid var(--border); padding: 56px 0 36px; }
    .footer-bottom { margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 12px; color: var(--muted); }
    /* Hidden owner drawer */
    #owner-modal { position: fixed; inset: 0; z-index: 100; background: rgba(0,0,0,.82); display: none; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }
    #owner-modal.open { display: flex; }
    .owner-panel { width: 100%; max-width: 720px; max-height: 90vh; overflow-y: auto; background: var(--surface); border: 1px solid var(--border-strong); padding: 32px; display: grid; gap: 18px; }
    .theme-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
    .theme-btn { padding: 10px; border: 1px solid var(--border); background: var(--bg); cursor: pointer; text-align: left; font-size: 12px; }
    .theme-btn.active { border-color: var(--accent); }
    .swatch { display: inline-block; width: 14px; height: 14px; margin-right: 6px; vertical-align: middle; }
    .hidden-trigger { cursor: default; user-select: none; }
    #intro { position: fixed; inset: 0; z-index: 90; background: #080808; color: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; padding: 40px; transition: opacity .6s ease; }
    #intro.done { opacity: 0; pointer-events: none; }
  </style>
</head>
<body>
  <div id="intro">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="font-mono" style="font-size:11px;letter-spacing:.16em;color:#A0A0A0;">INITIALIZING PORTFOLIO</span>
      <button class="btn-outline" style="color:#fff;border-color:rgba(255,255,255,.3);" id="skip-intro">Skip Intro</button>
    </div>
    <div>
      <p class="font-display" style="font-size:clamp(2.5rem,8vw,6.8rem);line-height:.95;" id="intro-name"></p>
      <p class="font-mono" style="margin-top:20px;font-size:12px;letter-spacing:.18em;color:var(--accent);" id="intro-role"></p>
    </div>
    <div style="height:1px;background:rgba(255,255,255,.15);overflow:hidden;">
      <div id="intro-bar" style="height:100%;width:0;background:var(--accent);transition:width 2.4s cubic-bezier(.16,1,.3,1);"></div>
    </div>
  </div>

  <header>
    <div class="container nav-inner">
      <button class="brand" id="brand-trigger"><span id="nav-brand">Abhishek</span><span class="accent">.</span></button>
      <nav class="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#process">Process</a>
      </nav>
      <div class="nav-actions">
        <button class="btn-outline" id="mode-toggle" aria-label="Toggle dark and white mode">White Mode</button>
        <a href="#contact" class="btn-accent" style="padding:9px 18px;font-size:12px;">Contact</a>
      </div>
    </div>
  </header>

  <main>
    <section id="hero" class="hero">
      <div class="container">
        <span class="kicker" id="hero-kicker"></span>
        <div class="hero-grid">
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:32px;">
            <div>
              <h1><span id="hero-line-1"></span><span class="italic" id="hero-line-2"></span></h1>
              <p style="font-size:22px;margin-top:28px;max-width:44ch;" id="hero-headline"></p>
              <p class="prose" id="hero-intro"></p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;">
              <a href="#projects" class="btn-accent" id="hero-cta"></a>
              <a href="#contact" style="font-size:13px;border-bottom:1px solid var(--accent);padding-bottom:3px;">Start a Conversation</a>
            </div>
          </div>
          <div class="hero-frame" id="hero-visual"></div>
        </div>
      </div>
    </section>

    <section id="about">
      <div class="container grid-2">
        <div>
          <span class="kicker">02 — About</span>
          <h2 class="section-title" id="about-heading"></h2>
          <p class="lead" id="about-lead"></p>
          <div id="about-paragraphs"></div>
          <blockquote class="quote" id="about-philosophy"></blockquote>
        </div>
        <div>
          <p style="font-size:12px;color:var(--muted);letter-spacing:.12em;">Core Interests &amp; Focus</p>
          <div class="list" id="about-interests"></div>
        </div>
      </div>
    </section>

    <section id="skills" class="alt-bg">
      <div class="container">
        <span class="kicker">03 — Skills &amp; Disciplines</span>
        <h2 class="section-title">Where Technical Craft Meets Visual Curiosity</h2>
        <div class="list" id="skills-list" style="margin-top:44px;"></div>
      </div>
    </section>

    <section id="projects">
      <div class="container">
        <span class="kicker">04 — Selected Work</span>
        <h2 class="section-title">Projects &amp; Experiments</h2>
        <div id="projects-root"></div>
      </div>
    </section>

    <section id="process" class="alt-bg">
      <div class="container">
        <span class="kicker">05 — Creative Process</span>
        <h2 class="section-title">How Ideas Become Digital Form</h2>
        <div class="process-grid">
          <div class="process-cell"><span class="process-num">01</span><div><h3>DISCOVER</h3><p class="prose" style="margin-top:8px;">Listen closely to the problem and define what genuinely deserves to be built.</p></div></div>
          <div class="process-cell"><span class="process-num">02</span><div><h3>EXPERIMENT</h3><p class="prose" style="margin-top:8px;">Prototype quickly across algorithms, interaction patterns, and visual rhythms.</p></div></div>
          <div class="process-cell"><span class="process-num">03</span><div><h3>CREATE</h3><p class="prose" style="margin-top:8px;">Shape concepts into clean software architecture and expressive interfaces.</p></div></div>
          <div class="process-cell"><span class="process-num">04</span><div><h3>REFINE</h3><p class="prose" style="margin-top:8px;">Polish contrast, responsiveness, motion, and edge cases until effortless.</p></div></div>
        </div>
      </div>
    </section>

    <section id="contact">
      <div class="container grid-2">
        <div>
          <span class="kicker">06 — Contact</span>
          <h2 class="section-title" id="contact-heading"></h2>
          <p class="prose" id="contact-subtext"></p>
          <div class="list" id="contact-links"></div>
        </div>
        <form class="form-box" id="contact-form">
          <div class="field"><label for="c-name">Your Name</label><input id="c-name" required /></div>
          <div class="field"><label for="c-email">Email Address</label><input id="c-email" type="email" required /></div>
          <div class="field"><label for="c-subject">Subject</label><input id="c-subject" required /></div>
          <div class="field"><label for="c-message">Message</label><textarea id="c-message" rows="4" required></textarea></div>
          <p id="contact-status" style="font-size:12px;color:var(--accent);"></p>
          <button type="submit" class="btn-accent" style="justify-self:start;">Send Message</button>
        </form>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <h2 class="font-display" style="font-size:clamp(2rem,4vw,3.5rem);" id="footer-name"></h2>
      <p style="font-size:12px;letter-spacing:.14em;color:var(--accent);margin-top:8px;" id="footer-title"></p>
      <div class="footer-bottom">
        <p class="hidden-trigger" id="footer-copy"></p>
        <p id="footer-tagline"></p>
      </div>
    </div>
  </footer>

  <!-- Hidden Owner Studio (opened ONLY via secret command) -->
  <div id="owner-modal" role="dialog" aria-modal="true" aria-label="Hidden Owner Studio">
    <div class="owner-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:14px;">
        <h2 class="font-display" style="font-size:28px;">Owner Studio</h2>
        <button type="button" class="btn-outline" id="owner-close">Close</button>
      </div>
      <div class="field">
        <label>Color Mode</label>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn-outline" id="owner-dark">Dark Mode</button>
          <button type="button" class="btn-outline" id="owner-light">White Mode</button>
        </div>
      </div>
      <div class="field">
        <label>Theme Palette</label>
        <div class="theme-grid" id="owner-themes"></div>
      </div>
      <div class="field"><label>Headline</label><input id="o-headline" /></div>
      <div class="field"><label>Intro Text</label><textarea id="o-intro" rows="3"></textarea></div>
      <div class="field"><label>Add New Project Title (optional)</label><input id="o-proj-title" placeholder="Project title..." /></div>
      <div class="field"><label>Project Summary</label><input id="o-proj-summary" placeholder="Short summary..." /></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button type="button" class="btn-accent" id="owner-save">Save Changes</button>
        <button type="button" class="btn-outline" id="owner-export">Export JSON</button>
      </div>
    </div>
  </div>

  <script>
    const THEMES = {
      vermilion: { name: 'Obsidian & Vermilion', dark: ['#080808','#FF421A','#FFFFFF'], light: ['#FAF9F7','#D93210','#111111'] },
      emerald:   { name: 'Emerald Studio',       dark: ['#060A08','#10B981','#F4F9F6'], light: ['#F7FAF8','#047857','#0E1A14'] },
      cobalt:    { name: 'Cobalt Monograph',     dark: ['#06080E','#3B82F6','#F5F7FC'], light: ['#F7F9FC','#1D4ED8','#0F172A'] },
      amber:     { name: 'Royal Amber',          dark: ['#0A0805','#F59E0B','#FAF7F0'], light: ['#FBF9F4','#B45309','#1C160C'] },
      crimson:   { name: 'Crimson Editorial',    dark: ['#090607','#E11D48','#FCF5F7'], light: ['#FCF8F9','#BE123C','#1D0F14'] },
      violet:    { name: 'Violet Noir',          dark: ['#08060D','#8B5CF6','#F7F5FC'], light: ['#F9F8FC','#6D28D9','#171126'] },
      silver:    { name: 'Monochrome Silver',    dark: ['#090909','#E5E5E5','#FFFFFF'], light: ['#FFFFFF','#18181B','#09090B'] },
      teal:      { name: 'Teal Architect',       dark: ['#060A0B','#14B8A6','#F3F9FA'], light: ['#F7FAFA','#0F766E','#0D1C1E'] }
    };

    const INITIAL_DATA = ${payload};
    const STORE_KEY = 'pa_html_portfolio_v1';
    let state = loadState();

    function loadState() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        return raw ? Object.assign({}, INITIAL_DATA, JSON.parse(raw)) : INITIAL_DATA;
      } catch { return INITIAL_DATA; }
    }
    function saveState() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
    }
    function esc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function applyTheme() {
      const mode = state.settings.colorMode || 'dark';
      const theme = THEMES[state.settings.themePreset] || THEMES.vermilion;
      const t = theme[mode];
      document.documentElement.setAttribute('data-mode', mode);
      document.documentElement.style.setProperty('--bg', t[0]);
      document.documentElement.style.setProperty('--accent', t[1]);
      document.documentElement.style.setProperty('--text', t[2]);
      document.getElementById('mode-toggle').textContent = mode === 'dark' ? 'White Mode' : 'Dark Mode';
    }
    function render() {
      applyTheme();
      const p = state.profile, a = state.about, s = state.settings;
      document.getElementById('nav-brand').textContent = p.secondLineName ? p.secondLineName.charAt(0) + p.secondLineName.slice(1).toLowerCase() : 'Abhishek';
      document.getElementById('hero-kicker').textContent = '01 — ' + p.title;
      document.getElementById('hero-line-1').textContent = p.firstLineName;
      document.getElementById('hero-line-2').textContent = p.secondLineName;
      document.getElementById('hero-headline').textContent = s.heroHeadline;
      document.getElementById('hero-intro').textContent = s.heroIntro;
      document.getElementById('hero-cta').textContent = s.ctaLabel + ' →';
      const hv = document.getElementById('hero-visual');
      hv.innerHTML = p.profileImage
        ? '<img src="' + esc(p.profileImage) + '" alt="' + esc(p.fullName) + '" />'
        : '<span class="font-display" style="font-size:48px;color:var(--accent);">' + esc((p.secondLineName || 'A').charAt(0)) + '</span><span class="font-mono" style="font-size:11px;color:var(--muted);">' + esc(p.title) + '</span>';

      document.getElementById('about-heading').textContent = a.heading;
      document.getElementById('about-lead').textContent = a.lead;
      document.getElementById('about-paragraphs').innerHTML = (a.paragraphs || []).map(x => '<p class="prose">' + esc(x) + '</p>').join('');
      document.getElementById('about-philosophy').textContent = '“' + a.philosophy + '”';
      document.getElementById('about-interests').innerHTML = (a.interests || []).map((x, i) => '<div class="list-row"><span>' + esc(x) + '</span><span class="font-mono" style="color:var(--muted);">0' + (i + 1) + '</span></div>').join('');

      document.getElementById('skills-list').innerHTML = (state.skills || []).map(sk => '<div class="list-row"><div><strong class="font-display" style="font-size:24px;font-weight:400;">' + esc(sk.name) + '</strong><p style="font-size:13px;color:var(--muted);">' + esc(sk.note) + '</p></div><span style="color:var(--accent);font-size:12px;">' + esc(sk.category) + '</span></div>').join('');

      const pub = (state.projects || []).filter(x => x.published);
      document.getElementById('projects-root').innerHTML = pub.length === 0
        ? '<div class="empty-box"><h3 class="font-display" style="font-size:clamp(1.8rem,4vw,3.2rem);">GOOD IDEAS ARE TAKING SHAPE.</h3><p class="prose">New experiments and projects are coming soon.</p></div>'
        : '<div class="projects-grid">' + pub.map(pr => '<article class="project-card"><div class="project-media">' + (pr.coverImage ? '<img src="' + esc(pr.coverImage) + '" alt="' + esc(pr.title) + '" />' : '<span class="font-display" style="font-size:28px;">' + esc(pr.title) + '</span>') + '</div><p style="font-size:12px;color:var(--muted);">' + esc(pr.category) + ' · ' + esc(pr.year) + '</p><h3 class="font-display" style="font-size:28px;margin:6px 0;">' + esc(pr.title) + '</h3><p class="prose" style="margin-top:0;">' + esc(pr.summary) + '</p></article>').join('') + '</div>';

      document.getElementById('contact-heading').textContent = s.contactHeading;
      document.getElementById('contact-subtext').textContent = s.contactSubtext;
      let linksHtml = '<a class="list-row" href="mailto:' + esc(p.email) + '"><span>Email</span><span>' + esc(p.email) + '</span></a>';
      if (p.githubUrl) linksHtml += '<a class="list-row" target="_blank" rel="noopener" href="' + esc(p.githubUrl) + '"><span>GitHub</span><span>' + esc(p.githubUrl.replace(/^https?:\\/\\//,'')) + '</span></a>';
      if (p.linkedinUrl) linksHtml += '<a class="list-row" target="_blank" rel="noopener" href="' + esc(p.linkedinUrl) + '"><span>LinkedIn</span><span>' + esc(p.linkedinUrl.replace(/^https?:\\/\\//,'')) + '</span></a>';
      document.getElementById('contact-links').innerHTML = linksHtml;

      document.getElementById('footer-name').textContent = p.fullName;
      document.getElementById('footer-title').textContent = p.title;
      document.getElementById('footer-copy').textContent = '© ' + new Date().getFullYear() + ' ' + p.fullName + '. All rights reserved.';
      document.getElementById('footer-tagline').textContent = s.footerTagline;
    }

    // Intro
    const introEl = document.getElementById('intro');
    document.getElementById('intro-name').textContent = state.profile.fullName;
    document.getElementById('intro-role').textContent = state.profile.title;
    requestAnimationFrame(() => document.getElementById('intro-bar').style.width = '100%');
    const closeIntro = () => introEl.classList.add('done');
    document.getElementById('skip-intro').onclick = closeIntro;
    setTimeout(closeIntro, 2600);

    // Public dark/white toggle
    document.getElementById('mode-toggle').onclick = () => {
      state.settings.colorMode = state.settings.colorMode === 'dark' ? 'light' : 'dark';
      saveState(); render();
    };

    // Contact form
    document.getElementById('contact-form').onsubmit = (e) => {
      e.preventDefault();
      const subj = document.getElementById('c-subject').value;
      const body = 'From: ' + document.getElementById('c-name').value + ' (' + document.getElementById('c-email').value + ')\\n\\n' + document.getElementById('c-message').value;
      window.location.href = 'mailto:' + encodeURIComponent(state.profile.email) + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
      document.getElementById('contact-status').textContent = 'Opening your email client to send directly to ' + state.profile.email + '.';
    };

    // Hidden Owner Studio triggers (no visible button anywhere!)
    function openOwner() {
      document.getElementById('o-headline').value = state.settings.heroHeadline;
      document.getElementById('o-intro').value = state.settings.heroIntro;
      const grid = document.getElementById('owner-themes');
      grid.innerHTML = Object.entries(THEMES).map(([id, t]) =>
        '<button type="button" class="theme-btn ' + (state.settings.themePreset === id ? 'active' : '') + '" data-theme="' + id + '"><span class="swatch" style="background:' + t.dark[1] + ';"></span>' + t.name + '</button>'
      ).join('');
      grid.querySelectorAll('[data-theme]').forEach(btn => btn.onclick = () => {
        state.settings.themePreset = btn.getAttribute('data-theme');
        saveState(); render(); openOwner();
      });
      document.getElementById('owner-modal').classList.add('open');
    }
    document.getElementById('owner-close').onclick = () => document.getElementById('owner-modal').classList.remove('open');
    document.getElementById('owner-dark').onclick = () => { state.settings.colorMode = 'dark'; saveState(); render(); };
    document.getElementById('owner-light').onclick = () => { state.settings.colorMode = 'light'; saveState(); render(); };
    document.getElementById('owner-save').onclick = () => {
      state.settings.heroHeadline = document.getElementById('o-headline').value;
      state.settings.heroIntro = document.getElementById('o-intro').value;
      const pt = document.getElementById('o-proj-title').value.trim();
      if (pt) {
        state.projects.push({ id: 'p_' + Date.now(), title: pt, category: 'Project', summary: document.getElementById('o-proj-summary').value.trim(), year: String(new Date().getFullYear()), published: true, coverImage: '' });
        document.getElementById('o-proj-title').value = '';
        document.getElementById('o-proj-summary').value = '';
      }
      saveState(); render();
      document.getElementById('owner-modal').classList.remove('open');
    };
    document.getElementById('owner-export').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'portfolio-backup.json'; a.click();
    };

    // Secret keyboard shortcut: Ctrl+Shift+O or typing "owner" / "abhishek"
    let buffer = '';
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault(); openOwner(); return;
      }
      if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-12);
        if (buffer.endsWith('owner') || buffer.endsWith('abhishek') || buffer.endsWith('/owner')) {
          buffer = ''; openOwner();
        }
      }
    });

    // Secret triple-click on brand or copyright
    function bindTripleTap(el) {
      let taps = 0, timer;
      el.addEventListener('click', () => {
        taps++;
        clearTimeout(timer);
        if (taps >= 3) { taps = 0; openOwner(); return; }
        timer = setTimeout(() => { taps = 0; }, 900);
      });
    }
    bindTripleTap(document.getElementById('brand-trigger'));
    bindTripleTap(document.getElementById('footer-copy'));

    render();
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'pathaboyina-abhishek-portfolio.html';
  anchor.click();
  URL.revokeObjectURL(url);
}
