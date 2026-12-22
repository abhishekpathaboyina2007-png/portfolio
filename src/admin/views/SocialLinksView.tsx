import { FormEvent, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CustomSocialLink, ProfileData, SiteSettings } from '../../types/portfolio';
import { createId } from '../../utils/crypto';
import { SaveResult } from '../../hooks/usePortfolioStore';

interface SocialLinksViewProps {
  profile: ProfileData;
  settings: SiteSettings;
  onSaveProfile: (profile: ProfileData) => SaveResult;
  onSaveSettings: (settings: SiteSettings) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function SocialLinksView({
  profile,
  settings,
  onSaveProfile,
  onSaveSettings,
  onNotify,
}: SocialLinksViewProps) {
  const [email, setEmail] = useState(profile.email);
  const [githubUrl, setGithubUrl] = useState(profile.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);
  const [customLinks, setCustomLinks] = useState<CustomSocialLink[]>(
    settings.customSocialLinks
  );
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const addCustomLink = () => {
    if (!newLabel.trim() || !newUrl.trim()) {
      onNotify('Enter both a platform label and URL.', 'error');
      return;
    }
    setCustomLinks((p) => [
      ...p,
      { id: createId('soc'), label: newLabel.trim(), url: newUrl.trim() },
    ]);
    setNewLabel('');
    setNewUrl('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const r1 = onSaveProfile({ ...profile, email, githubUrl, linkedinUrl });
    const r2 = onSaveSettings({ ...settings, customSocialLinks: customLinks });
    if (r1.ok && r2.ok) {
      onNotify('Social links updated.');
    } else {
      onNotify(r1.error ?? r2.error ?? 'Could not save links.', 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b flex items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">Social Links</p>
          <h1 className="font-display text-3xl md:text-4xl text-primary">
            Contact &amp; Profiles
          </h1>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          Save Links
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs text-secondary mb-2">Public Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">GitHub URL</label>
          <input
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">
            LinkedIn URL (stays hidden on public site until provided)
          </label>
          <input
            type="url"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="Not provided yet"
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="pt-8 hairline-t space-y-5">
        <h2 className="text-sm font-medium text-primary">Additional Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Platform (e.g., X, Behance)"
            className="md:col-span-4 bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="https://..."
            className="md:col-span-6 bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={addCustomLink}
            className="md:col-span-2 inline-flex items-center justify-center gap-1.5 border border-strong hover:border-accent text-xs text-primary py-3 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>

        {customLinks.length > 0 && (
          <ul className="divide-subtle hairline-t hairline-b">
            {customLinks.map((link) => (
              <li
                key={link.id}
                className="py-3.5 flex items-center justify-between gap-4 text-sm"
              >
                <div className="min-w-0">
                  <p className="text-primary">{link.label}</p>
                  <p className="text-xs text-secondary truncate">{link.url}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCustomLinks((p) => p.filter((item) => item.id !== link.id))
                  }
                  aria-label={`Remove ${link.label}`}
                  className="text-secondary hover:text-accent cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
}
