import { ChangeEvent, FormEvent, useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { ProfileData } from '../../types/portfolio';
import { processImageUpload } from '../../utils/media';
import { SaveResult } from '../../hooks/usePortfolioStore';
import { EditorialImage } from '../../components/EditorialImage';

interface ProfileViewProps {
  profile: ProfileData;
  onSave: (profile: ProfileData) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function ProfileView({ profile, onSave, onNotify }: ProfileViewProps) {
  const [form, setForm] = useState<ProfileData>(profile);
  const [uploading, setUploading] = useState(false);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const result = await processImageUpload(file, 960, 0.84);
    setUploading(false);
    if (!result.ok || !result.dataUrl) {
      onNotify(result.error ?? 'Failed to load image.', 'error');
      return;
    }
    setForm((prev) => ({ ...prev, profileImage: result.dataUrl! }));
    onNotify('Portrait ready. Click Save Profile to publish.');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onSave(form);
    if (res.ok) {
      onNotify('Profile saved and updated on your portfolio.');
    } else {
      onNotify(res.error ?? 'Unable to save profile.', 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b flex items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">Profile</p>
          <h1 className="font-display text-3xl md:text-4xl text-primary">
            Personal Identity
          </h1>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Save Profile
        </button>
      </div>

      {/* Editable Profile Photograph */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start pb-10 hairline-b">
        <div className="sm:col-span-4">
          <div className="aspect-[3/4] w-full max-w-[220px] bg-canvas-alt border border-strong overflow-hidden">
            <EditorialImage
              src={form.profileImage}
              alt="Profile photograph preview"
              fallbackLabel="No Photo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="sm:col-span-8 space-y-4">
          <h2 className="text-sm font-medium text-primary">Profile Photograph</h2>
          <p className="text-xs leading-relaxed text-secondary max-w-md">
            Upload your own photograph (JPG, PNG, or WebP, max 5 MB). When empty, the hero displays the abstract obsidian editorial artwork instead.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-strong hover:border-accent text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Processing...' : 'Upload Photograph'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
            {form.profileImage && (
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, profileImage: '' }))}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs text-secondary hover:text-accent hairline transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-xs text-secondary mb-2">Full Name</label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">Professional Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">
            Hero Name — Line 1
          </label>
          <input
            type="text"
            value={form.firstLineName}
            onChange={(e) => setForm((p) => ({ ...p, firstLineName: e.target.value }))}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">
            Hero Name — Line 2 (Accent)
          </label>
          <input
            type="text"
            value={form.secondLineName}
            onChange={(e) => setForm((p) => ({ ...p, secondLineName: e.target.value }))}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">Email Address</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">Availability Note</label>
          <input
            type="text"
            value={form.availabilityNote}
            onChange={(e) =>
              setForm((p) => ({ ...p, availabilityNote: e.target.value }))
            }
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-secondary mb-2">Short Biography</label>
        <textarea
          rows={4}
          value={form.bio}
          onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
          className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-xs text-secondary mb-2">GitHub URL</label>
          <input
            type="url"
            value={form.githubUrl}
            onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
            placeholder="https://github.com/..."
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">
            LinkedIn URL (hidden publicly if blank)
          </label>
          <input
            type="url"
            value={form.linkedinUrl}
            onChange={(e) => setForm((p) => ({ ...p, linkedinUrl: e.target.value }))}
            placeholder="https://linkedin.com/in/..."
            className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
      </div>
    </form>
  );
}
