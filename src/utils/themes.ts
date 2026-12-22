import { ColorMode, ThemePresetId } from '../types/portfolio';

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
  accentText: string; // text color on top of accent background
}

export interface ThemePreset {
  id: ThemePresetId;
  name: string;
  tagline: string;
  dark: ThemeTokens;
  light: ThemeTokens;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'vermilion',
    name: 'Obsidian & Vermilion',
    tagline: 'Signature editorial contrast',
    dark: {
      bg: '#080808',
      bgAlt: '#0B0B0B',
      surface: '#111111',
      surfaceElevated: '#171717',
      footerBg: '#060606',
      textPrimary: '#FFFFFF',
      textSecondary: '#A0A0A0',
      textMuted: 'rgba(255, 255, 255, 0.55)',
      borderSubtle: 'rgba(255, 255, 255, 0.1)',
      borderStrong: 'rgba(255, 255, 255, 0.22)',
      navBg: 'rgba(8, 8, 8, 0.92)',
      accent: '#FF421A',
      accentText: '#FFFFFF',
    },
    light: {
      bg: '#FAF9F7',
      bgAlt: '#F3F1ED',
      surface: '#FFFFFF',
      surfaceElevated: '#EDEAE4',
      footerBg: '#EFECE6',
      textPrimary: '#111111',
      textSecondary: '#57534E',
      textMuted: 'rgba(17, 17, 17, 0.56)',
      borderSubtle: 'rgba(17, 17, 17, 0.1)',
      borderStrong: 'rgba(17, 17, 17, 0.22)',
      navBg: 'rgba(250, 249, 247, 0.92)',
      accent: '#D93210',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald Studio',
    tagline: 'Botanical depth and calm clarity',
    dark: {
      bg: '#060A08',
      bgAlt: '#090F0C',
      surface: '#0F1713',
      surfaceElevated: '#16221C',
      footerBg: '#040705',
      textPrimary: '#F4F9F6',
      textSecondary: '#97ACA1',
      textMuted: 'rgba(244, 249, 246, 0.55)',
      borderSubtle: 'rgba(244, 249, 246, 0.1)',
      borderStrong: 'rgba(244, 249, 246, 0.22)',
      navBg: 'rgba(6, 10, 8, 0.92)',
      accent: '#10B981',
      accentText: '#052E16',
    },
    light: {
      bg: '#F7FAF8',
      bgAlt: '#EEF4F0',
      surface: '#FFFFFF',
      surfaceElevated: '#E5EFE9',
      footerBg: '#E9F0EC',
      textPrimary: '#0E1A14',
      textSecondary: '#475C51',
      textMuted: 'rgba(14, 26, 20, 0.56)',
      borderSubtle: 'rgba(14, 26, 20, 0.1)',
      borderStrong: 'rgba(14, 26, 20, 0.22)',
      navBg: 'rgba(247, 250, 248, 0.92)',
      accent: '#047857',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'cobalt',
    name: 'Cobalt Monograph',
    tagline: 'Architectural precision blue',
    dark: {
      bg: '#06080E',
      bgAlt: '#0A0D16',
      surface: '#101522',
      surfaceElevated: '#171E30',
      footerBg: '#04060A',
      textPrimary: '#F5F7FC',
      textSecondary: '#9AA4B8',
      textMuted: 'rgba(245, 247, 252, 0.55)',
      borderSubtle: 'rgba(245, 247, 252, 0.1)',
      borderStrong: 'rgba(245, 247, 252, 0.22)',
      navBg: 'rgba(6, 8, 14, 0.92)',
      accent: '#3B82F6',
      accentText: '#FFFFFF',
    },
    light: {
      bg: '#F7F9FC',
      bgAlt: '#EEF2F8',
      surface: '#FFFFFF',
      surfaceElevated: '#E4EAF4',
      footerBg: '#E8EDF5',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      textMuted: 'rgba(15, 23, 42, 0.56)',
      borderSubtle: 'rgba(15, 23, 42, 0.1)',
      borderStrong: 'rgba(15, 23, 42, 0.22)',
      navBg: 'rgba(247, 249, 252, 0.92)',
      accent: '#1D4ED8',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'amber',
    name: 'Royal Amber',
    tagline: 'Warm bronze and gallery light',
    dark: {
      bg: '#0A0805',
      bgAlt: '#0F0C08',
      surface: '#16120C',
      surfaceElevated: '#201A12',
      footerBg: '#070503',
      textPrimary: '#FAF7F0',
      textSecondary: '#ADA392',
      textMuted: 'rgba(250, 247, 240, 0.55)',
      borderSubtle: 'rgba(250, 247, 240, 0.1)',
      borderStrong: 'rgba(250, 247, 240, 0.22)',
      navBg: 'rgba(10, 8, 5, 0.92)',
      accent: '#F59E0B',
      accentText: '#1C1304',
    },
    light: {
      bg: '#FBF9F4',
      bgAlt: '#F4EFE4',
      surface: '#FFFFFF',
      surfaceElevated: '#EDE5D5',
      footerBg: '#F0EAD9',
      textPrimary: '#1C160C',
      textSecondary: '#5C513D',
      textMuted: 'rgba(28, 22, 12, 0.56)',
      borderSubtle: 'rgba(28, 22, 12, 0.1)',
      borderStrong: 'rgba(28, 22, 12, 0.22)',
      navBg: 'rgba(251, 249, 244, 0.92)',
      accent: '#B45309',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'crimson',
    name: 'Crimson Editorial',
    tagline: 'High-contrast magazine red',
    dark: {
      bg: '#090607',
      bgAlt: '#0F0A0C',
      surface: '#160F12',
      surfaceElevated: '#20151A',
      footerBg: '#060405',
      textPrimary: '#FCF5F7',
      textSecondary: '#AC999F',
      textMuted: 'rgba(252, 245, 247, 0.55)',
      borderSubtle: 'rgba(252, 245, 247, 0.1)',
      borderStrong: 'rgba(252, 245, 247, 0.22)',
      navBg: 'rgba(9, 6, 7, 0.92)',
      accent: '#E11D48',
      accentText: '#FFFFFF',
    },
    light: {
      bg: '#FCF8F9',
      bgAlt: '#F5EDF0',
      surface: '#FFFFFF',
      surfaceElevated: '#EDE0E5',
      footerBg: '#F2E8EC',
      textPrimary: '#1D0F14',
      textSecondary: '#614650',
      textMuted: 'rgba(29, 15, 20, 0.56)',
      borderSubtle: 'rgba(29, 15, 20, 0.1)',
      borderStrong: 'rgba(29, 15, 20, 0.22)',
      navBg: 'rgba(252, 248, 249, 0.92)',
      accent: '#BE123C',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'violet',
    name: 'Violet Noir',
    tagline: 'Twilight indigo sophistication',
    dark: {
      bg: '#08060D',
      bgAlt: '#0C0914',
      surface: '#120E1D',
      surfaceElevated: '#1B152A',
      footerBg: '#050409',
      textPrimary: '#F7F5FC',
      textSecondary: '#A49BB5',
      textMuted: 'rgba(247, 245, 252, 0.55)',
      borderSubtle: 'rgba(247, 245, 252, 0.1)',
      borderStrong: 'rgba(247, 245, 252, 0.22)',
      navBg: 'rgba(8, 6, 13, 0.92)',
      accent: '#8B5CF6',
      accentText: '#FFFFFF',
    },
    light: {
      bg: '#F9F8FC',
      bgAlt: '#F0EDF6',
      surface: '#FFFFFF',
      surfaceElevated: '#E7E2F1',
      footerBg: '#ECE8F4',
      textPrimary: '#171126',
      textSecondary: '#544A69',
      textMuted: 'rgba(23, 17, 38, 0.56)',
      borderSubtle: 'rgba(23, 17, 38, 0.1)',
      borderStrong: 'rgba(23, 17, 38, 0.22)',
      navBg: 'rgba(249, 248, 252, 0.92)',
      accent: '#6D28D9',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'silver',
    name: 'Monochrome Silver',
    tagline: 'Pure architectural neutrality',
    dark: {
      bg: '#090909',
      bgAlt: '#0F0F0F',
      surface: '#151515',
      surfaceElevated: '#1E1E1E',
      footerBg: '#050505',
      textPrimary: '#FFFFFF',
      textSecondary: '#A3A3A3',
      textMuted: 'rgba(255, 255, 255, 0.55)',
      borderSubtle: 'rgba(255, 255, 255, 0.12)',
      borderStrong: 'rgba(255, 255, 255, 0.28)',
      navBg: 'rgba(9, 9, 9, 0.92)',
      accent: '#E5E5E5',
      accentText: '#090909',
    },
    light: {
      bg: '#FFFFFF',
      bgAlt: '#F4F4F5',
      surface: '#FFFFFF',
      surfaceElevated: '#E4E4E7',
      footerBg: '#F4F4F5',
      textPrimary: '#09090B',
      textSecondary: '#52525B',
      textMuted: 'rgba(9, 9, 11, 0.56)',
      borderSubtle: 'rgba(9, 9, 11, 0.11)',
      borderStrong: 'rgba(9, 9, 11, 0.25)',
      navBg: 'rgba(255, 255, 255, 0.92)',
      accent: '#18181B',
      accentText: '#FFFFFF',
    },
  },
  {
    id: 'teal',
    name: 'Teal Architect',
    tagline: 'Cool mineral steel and teal',
    dark: {
      bg: '#060A0B',
      bgAlt: '#0A1012',
      surface: '#10191C',
      surfaceElevated: '#162328',
      footerBg: '#040708',
      textPrimary: '#F3F9FA',
      textSecondary: '#96AAB0',
      textMuted: 'rgba(243, 249, 250, 0.55)',
      borderSubtle: 'rgba(243, 249, 250, 0.1)',
      borderStrong: 'rgba(243, 249, 250, 0.22)',
      navBg: 'rgba(6, 10, 11, 0.92)',
      accent: '#14B8A6',
      accentText: '#042F2E',
    },
    light: {
      bg: '#F7FAFA',
      bgAlt: '#EDF3F3',
      surface: '#FFFFFF',
      surfaceElevated: '#E1ECEC',
      footerBg: '#E6EFEF',
      textPrimary: '#0D1C1E',
      textSecondary: '#475D61',
      textMuted: 'rgba(13, 28, 30, 0.56)',
      borderSubtle: 'rgba(13, 28, 30, 0.1)',
      borderStrong: 'rgba(13, 28, 30, 0.22)',
      navBg: 'rgba(247, 250, 250, 0.92)',
      accent: '#0F766E',
      accentText: '#FFFFFF',
    },
  },
];

export function getThemePreset(id?: ThemePresetId): ThemePreset {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}

export function applyThemeToDocument(
  presetId: ThemePresetId,
  mode: ColorMode,
  customAccent?: string
): void {
  const preset = getThemePreset(presetId);
  const tokens = mode === 'light' ? preset.light : preset.dark;
  const root = document.documentElement;

  root.classList.toggle('dark', mode === 'dark');
  root.classList.toggle('light', mode === 'light');
  root.style.colorScheme = mode;

  const accent = customAccent?.trim() || tokens.accent;
  const useCustom =
    Boolean(customAccent?.trim()) &&
    customAccent!.toUpperCase() !== preset.dark.accent.toUpperCase() &&
    customAccent!.toUpperCase() !== preset.light.accent.toUpperCase();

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
  root.style.setProperty('--accent', useCustom ? accent : tokens.accent);
  root.style.setProperty('--accent-text', useCustom ? '#FFFFFF' : tokens.accentText);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', tokens.bg);
  }
}
