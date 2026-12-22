import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Download,
  FileCode2,
  KeyRound,
  Moon,
  Play,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import { ColorMode, PortfolioData, SiteSettings, ThemePresetId } from '../../types/portfolio';
import { SaveResult } from '../../hooks/usePortfolioStore';
import { exportPortfolioJson } from '../../utils/storage';
import { THEME_PRESETS } from '../../utils/themes';
import { downloadStandaloneHtml } from '../../utils/exportStandaloneHtml';
import { ConfirmDialog } from '../../components/ConfirmDialog';

interface SettingsViewProps {
  data: PortfolioData;
  onSaveSettings: (settings: SiteSettings) => SaveResult;
  onImport: (incoming: Partial<PortfolioData>) => SaveResult;
  onResetAll: () => SaveResult;
  onReplayIntro: () => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function SettingsView({
  data,
  onSaveSettings,
  onImport,
  onResetAll,
  onReplayIntro,
  onNotify,
}: SettingsViewProps) {
  const [form, setForm] = useState<SiteSettings>(data.settings);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setForm(data.settings);
  }, [data.settings]);

  const activeMode: ColorMode = form.colorMode || 'dark';
  const activePreset: ThemePresetId = form.themePreset || 'vermilion';

  const applyInstantMode = (mode: ColorMode) => {
    const preset = THEME_PRESETS.find((t) => t.id === activePreset) ?? THEME_PRESETS[0];
    const next: SiteSettings = {
      ...form,
      colorMode: mode,
      accentColor: mode === 'light' ? preset.light.accent : preset.dark.accent,
    };
    setForm(next);
    onSaveSettings(next);
    onNotify(`Applied ${mode === 'dark' ? 'Dark Mode' : 'White Mode'}.`);
  };

  const applyInstantTheme = (presetId: ThemePresetId) => {
    const preset = THEME_PRESETS.find((t) => t.id === presetId) ?? THEME_PRESETS[0];
    const next: SiteSettings = {
      ...form,
      themePreset: presetId,
      accentColor: activeMode === 'light' ? preset.light.accent : preset.dark.accent,
    };
    setForm(next);
    onSaveSettings(next);
    onNotify(`Theme changed to ${preset.name}.`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onSaveSettings(form);
    if (res.ok) {
      onNotify('Website settings saved.');
    } else {
      onNotify(res.error ?? 'Could not save settings.', 'error');
    }
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<PortfolioData>;
      if (typeof parsed !== 'object' || parsed === null) {
        onNotify('Invalid backup file format.', 'error');
        return;
      }
      const res = onImport(parsed);
      if (res.ok) {
        onNotify('Backup imported successfully.');
      } else {
        onNotify(res.error ?? 'Import failed.', 'error');
      }
    } catch {
      onNotify('Could not read JSON backup file.', 'error');
    }
  };

  return (
    <div className="space-y-12 max-w-5xl">
      {/* Header */}
      <div className="pb-6 hairline-b flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">Themes &amp; Settings</p>
          <h1 className="font-display text-3xl md:text-4xl text-primary">
            Appearance &amp; Configuration
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            downloadStandaloneHtml({ ...data, settings: form });
            onNotify('Standalone HTML file downloaded.');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileCode2 className="w-4 h-4" />
          <span>Download Standalone HTML</span>
        </button>
      </div>

      {/* Color Mode Selector */}
      <div className="space-y-5">
        <div>
          <h2 className="font-display text-2xl text-primary">Color Mode</h2>
          <p className="text-xs text-secondary mt-1">
            Switch instantly between Dark Mode and White Mode across the portfolio and dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
          <button
            type="button"
            onClick={() => applyInstantMode('dark')}
            className={`p-5 text-left border transition-colors flex items-center justify-between cursor-pointer ${
              activeMode === 'dark'
                ? 'border-accent bg-surface'
                : 'border-subtle bg-canvas-alt hover:border-strong'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm font-medium text-primary">Dark Mode</p>
                <p className="text-xs text-secondary">Deep obsidian editorial look</p>
              </div>
            </div>
            {activeMode === 'dark' && <Check className="w-4 h-4 text-accent" />}
          </button>

          <button
            type="button"
            onClick={() => applyInstantMode('light')}
            className={`p-5 text-left border transition-colors flex items-center justify-between cursor-pointer ${
              activeMode === 'light'
                ? 'border-accent bg-surface'
                : 'border-subtle bg-canvas-alt hover:border-strong'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sun className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm font-medium text-primary">White Mode</p>
                <p className="text-xs text-secondary">Crisp museum paper look</p>
              </div>
            </div>
            {activeMode === 'light' && <Check className="w-4 h-4 text-accent" />}
          </button>
        </div>
      </div>

      {/* Curated Theme Palette Gallery (8 Themes) */}
      <div className="space-y-5 pt-8 hairline-t">
        <div>
          <h2 className="font-display text-2xl text-primary">Editorial Theme Gallery</h2>
          <p className="text-xs text-secondary mt-1">
            Click any theme to preview and save it instantly across both dark and white modes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEME_PRESETS.map((preset) => {
            const selected = activePreset === preset.id;
            const preview = activeMode === 'light' ? preset.light : preset.dark;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyInstantTheme(preset.id)}
                className={`p-4 text-left border transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                  selected
                    ? 'border-accent bg-surface'
                    : 'border-subtle bg-canvas-alt hover:border-strong'
                }`}
              >
                {/* Live swatch strip */}
                <div
                  className="h-14 w-full border flex items-end justify-between p-2.5"
                  style={{
                    backgroundColor: preview.bg,
                    borderColor: preview.borderStrong,
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-5 h-5 block"
                      style={{ backgroundColor: preview.surface }}
                    />
                    <span
                      className="w-5 h-5 block"
                      style={{ backgroundColor: preview.accent }}
                    />
                    <span
                      className="w-5 h-5 block"
                      style={{ backgroundColor: preview.textPrimary }}
                    />
                  </div>
                  {selected && (
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: preview.accent }}
                    >
                      Active
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium text-primary">{preset.name}</p>
                  <p className="text-xs text-secondary mt-0.5">{preset.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label htmlFor="custom-accent" className="text-xs text-secondary">
            Custom Accent Override:
          </label>
          <input
            id="custom-accent"
            type="color"
            value={form.accentColor}
            onChange={(e) => setForm((p) => ({ ...p, accentColor: e.target.value }))}
            className="h-8 w-12 bg-transparent border border-subtle cursor-pointer"
          />
          <span className="font-mono-tech text-xs text-secondary">{form.accentColor}</span>
        </div>
      </div>

      {/* Private Owner Access Commands Reference */}
      <div className="p-6 bg-surface hairline space-y-3">
        <div className="flex items-center gap-2.5">
          <KeyRound className="w-4 h-4 text-accent" />
          <h2 className="text-sm font-medium text-primary">
            Hidden Owner Access Commands
          </h2>
        </div>
        <p className="text-xs text-secondary leading-relaxed">
          All visible owner links and buttons have been removed from the public site. Use any of these private triggers to open Owner Studio:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-3 bg-canvas-alt hairline">
            <p className="text-primary font-medium">Keyboard Shortcut</p>
            <p className="font-mono-tech text-accent mt-1">Ctrl + Shift + O</p>
          </div>
          <div className="p-3 bg-canvas-alt hairline">
            <p className="text-primary font-medium">Typed Secret Word</p>
            <p className="font-mono-tech text-accent mt-1">owner · abhishek</p>
          </div>
          <div className="p-3 bg-canvas-alt hairline">
            <p className="text-primary font-medium">Touch / Mouse Tap</p>
            <p className="text-secondary mt-1">Triple-click logo or copyright</p>
          </div>
        </div>
      </div>

      {/* Copy & Section Visibility Form */}
      <form onSubmit={handleSubmit} className="space-y-8 pt-6 hairline-t">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-primary">Website Copy &amp; Sections</h2>
          <button
            type="submit"
            className="px-6 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            Save Settings
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs text-secondary mb-2">Hero Headline</label>
            <input
              type="text"
              value={form.heroHeadline}
              onChange={(e) => setForm((p) => ({ ...p, heroHeadline: e.target.value }))}
              className="w-full bg-surface border border-subtle focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Hero Introduction</label>
            <textarea
              rows={3}
              value={form.heroIntro}
              onChange={(e) => setForm((p) => ({ ...p, heroIntro: e.target.value }))}
              className="w-full bg-surface border border-subtle focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-secondary mb-2">Hero Button Label</label>
              <input
                type="text"
                value={form.ctaLabel}
                onChange={(e) => setForm((p) => ({ ...p, ctaLabel: e.target.value }))}
                className="w-full bg-surface border border-subtle focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-2">Contact Heading</label>
              <input
                type="text"
                value={form.contactHeading}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contactHeading: e.target.value }))
                }
                className="w-full bg-surface border border-subtle focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Footer Tagline</label>
            <input
              type="text"
              value={form.footerTagline}
              onChange={(e) => setForm((p) => ({ ...p, footerTagline: e.target.value }))}
              className="w-full bg-surface border border-subtle focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>

          <div className="pt-4 hairline-t space-y-3">
            <label className="flex items-center gap-3 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPubliclyVisible}
                onChange={(e) =>
                  setForm((p) => ({ ...p, isPubliclyVisible: e.target.checked }))
                }
                className="w-4 h-4"
                style={{ accentColor: 'var(--accent)' }}
              />
              <span>Portfolio publicly visible</span>
            </label>
            <label className="flex items-center gap-3 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.showProcessSection}
                onChange={(e) =>
                  setForm((p) => ({ ...p, showProcessSection: e.target.checked }))
                }
                className="w-4 h-4"
                style={{ accentColor: 'var(--accent)' }}
              />
              <span>Show Creative Process section</span>
            </label>
            <label className="flex items-center gap-3 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.showExperienceSection}
                onChange={(e) =>
                  setForm((p) => ({ ...p, showExperienceSection: e.target.checked }))
                }
                className="w-4 h-4"
                style={{ accentColor: 'var(--accent)' }}
              />
              <span>Show Experience section (when entries exist)</span>
            </label>
          </div>
        </div>
      </form>

      {/* Utilities & Export */}
      <div className="pt-10 hairline-t space-y-5">
        <h2 className="font-display text-2xl text-primary">Tools, HTML Export &amp; Backup</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              downloadStandaloneHtml({ ...data, settings: form });
              onNotify('Standalone HTML file downloaded.');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-accent text-accent hover:bg-accent hover:text-[var(--accent-text)] transition-colors cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Export Single HTML File</span>
          </button>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-strong hover:border-accent text-primary cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Replay Opening Animation</span>
          </button>
          <button
            type="button"
            onClick={() => exportPortfolioJson(data)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-strong hover:border-accent text-primary cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON Backup</span>
          </button>
          <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-strong hover:border-accent text-primary cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON Backup</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-subtle text-secondary hover:text-accent cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Data</span>
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset Portfolio Data?"
        message="This restores all fields, projects, and messages in this browser back to the initial empty state. Export a JSON backup first if you want to keep your changes."
        confirmLabel="Reset Everything"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          onResetAll();
          onNotify('Local workspace reset to defaults.');
        }}
      />
    </div>
  );
}
