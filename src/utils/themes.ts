import { ThemePresetId } from '../types/portfolio';

export interface ThemeTokens {
  bg: string;
  bgAlt: string;
  surface: string;
  surfaceElevated: string;
  footerBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  borderStrong: string;
  navBg: string;
  accent: string;
  accentSoft: string;
  accentText: string;
}

export interface ThemePreset {
  id: ThemePresetId;
  name: string;
  tagline: string;
  tokens: ThemeTokens;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'cobalt',
    name: 'Executive Cobalt',
    tagline: 'Pure white with architectural cobalt',
    tokens: {
      bg: '#FFFFFF',
      bgAlt: '#F6F7FA',
      surface: '#FFFFFF',
      surfaceElevated: '#EEF0F6',
      footerBg: '#F4F5F8',
      textPrimary: '#111318',
      textSecondary: '#525A6B',
      textMuted: 'rgba(17, 19, 24, 0.56)',
      borderSubtle: '#E4E7EE',
      borderStrong: '#C5CCD9',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#1B4DFF',
      accentSoft: 'rgba(27, 77, 255, 0.08)',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'charcoal',
    name: 'Swiss Monochrome',
    tagline: 'Minimal graphite and gallery white',
    tokens: {
      bg: '#FFFFFF',
      bgAlt: '#F5F5F5',
      surface: '#FFFFFF',
      surfaceElevated: '#EBEBEB',
      footerBg: '#F4F4F4',
      textPrimary: '#111111',
      textSecondary: '#525252',
      textMuted: 'rgba(17, 17, 17, 0.55)',
      borderSubtle: '#E5E5E5',
      borderStrong: '#BFBFBF',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#18181B',
      accentSoft: 'rgba(24, 24, 27, 0.07)',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'forest',
    name: 'Botanical Slate',
    tagline: 'Crisp porcelain with deep pine',
    tokens: {
      bg: '#FFFFFF',
      bgAlt: '#F4F7F5',
      surface: '#FFFFFF',
      surfaceElevated: '#E8EEEA',
      footerBg: '#F1F5F2',
      textPrimary: '#111915',
      textSecondary: '#4B5E54',
      textMuted: 'rgba(17, 25, 21, 0.56)',
      borderSubtle: '#DCE4DF',
      borderStrong: '#BAC9C0',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#0F5C46',
      accentSoft: 'rgba(15, 92, 70, 0.08)',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'burgundy',
    name: 'Editorial Garnet',
    tagline: 'Timeless ivory and refined wine',
    tokens: {
      bg: '#FFFEFC',
      bgAlt: '#F8F5F4',
      surface: '#FFFFFF',
      surfaceElevated: '#EFEAE8',
      footerBg: '#F5F1F0',
      textPrimary: '#1A1315',
      textSecondary: '#5E5054',
      textMuted: 'rgba(26, 19, 21, 0.56)',
      borderSubtle: '#E6DEDC',
      borderStrong: '#CEBEC1',
      navBg: 'rgba(255, 254, 252, 0.92)',
      accent: '#8F1D3A',
      accentSoft: 'rgba(143, 29, 58, 0.08)',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'amber',
    name: 'Warm Bronze',
    tagline: 'Alabaster paper with burnished amber',
    tokens: {
      bg: '#FFFFFF',
      bgAlt: '#F9F7F3',
      surface: '#FFFFFF',
      surfaceElevated: '#F1ECE2',
      footerBg: '#F6F3EC',
      textPrimary: '#1C1710',
      textSecondary: '#5E5443',
      textMuted: 'rgba(28, 23, 16, 0.56)',
      borderSubtle: '#E6E0D3',
      borderStrong: '#CFC5B2',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#9A5B13',
      accentSoft: 'rgba(154, 91, 19, 0.08)',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'teal',
    name: 'Harbor Teal',
    tagline: 'Clean alabaster with maritime teal',
    tokens: {
      bg: '#FFFFFF',
      bgAlt: '#F3F7F8',
      surface: '#FFFFFF',
      surfaceElevated: '#E5EEF0',
      footerBg: '#F0F5F6',
      textPrimary: '#0F1A1C',
      textSecondary: '#475B60',
      textMuted: 'rgba(15, 26, 28, 0.56)',
      borderSubtle: '#DCE5E7',
      borderStrong: '#BCCBD0',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#0E6B74',
      accentSoft: 'rgba(14, 107, 116, 0.08)',
      accentText: '#FFFFFF',
    },
  },
];

export function getThemePreset(id?: ThemePresetId): ThemePreset {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}

export function applyThemeToDocument(
  presetId: ThemePresetId,
  customAccent?: string
): void {
  const preset = getThemePreset(presetId);
  const tokens = preset.tokens;
  const root = document.documentElement;

  root.classList.remove('dark');
  root.classList.add('light');
  root.style.colorScheme = 'light';

  const trimmed = customAccent?.trim();
  const useCustom =
    Boolean(trimmed) && trimmed!.toUpperCase() !== tokens.accent.toUpperCase();

  root.style.setProperty('--bg', tokens.bg);
  root.style.setProperty('--bg-alt', tokens.bgAlt);
  root.style.setProperty('--surface', tokens.surface);
  root.style.setProperty('--surface-elevated', tokens.surfaceElevated);
  root.style.setProperty('--footer-bg', tokens.footerBg);
  root.style.setProperty('--text-primary', tokens.textPrimary);
  root.style.setProperty('--text-secondary', tokens.textSecondary);
  root.style.setProperty('--text-muted', tokens.textMuted);
  root.style.setProperty('--border-subtle', tokens.borderSubtle);
  root.style.setProperty('--border-strong', tokens.borderStrong);
  root.style.setProperty('--nav-bg', tokens.navBg);
  root.style.setProperty('--accent', useCustom ? trimmed! : tokens.accent);
  root.style.setProperty('--accent-soft', tokens.accentSoft);
  root.style.setProperty('--accent-text', tokens.accentText);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', tokens.bg);
  }
}
