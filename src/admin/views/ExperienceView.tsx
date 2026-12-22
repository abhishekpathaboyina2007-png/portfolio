import { FormEvent, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { ExperienceItem } from '../../types/portfolio';
import { SaveResult } from '../../hooks/usePortfolioStore';
import { ConfirmDialog } from '../../components/ConfirmDialog';

interface ExperienceViewProps {
  experience: ExperienceItem[];
  onUpsert: (
    item: Omit<ExperienceItem, 'id' | 'order'> & { id?: string; order?: number }
  ) => SaveResult;
  onDelete: (id: string) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function ExperienceView({
  experience,
  onUpsert,
  onDelete,
  onNotify,
}: ExperienceViewProps) {
  const ordered = [...experience].sort((a, b) => a.order - b.order);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    role: '',
    organization: '',
    period: '',
    location: '',
    description: '',
  });
  const [deleteTarget, setDeleteTarget] = useState<ExperienceItem | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setForm({ role: '', organization: '', period: '', location: '', description: '' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.role.trim() || !form.organization.trim()) {
      onNotify('Role and organization are required.', 'error');
      return;
    }
    const res = onUpsert({
      id: editingId ?? undefined,
      role: form.role.trim(),
      organization: form.organization.trim(),
      period: form.period.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
    });
    if (res.ok) {
      onNotify(editingId ? 'Experience updated.' : 'Experience entry added.');
      resetForm();
    } else {
      onNotify(res.error ?? 'Could not save entry.', 'error');
    }
  };

  return (
    <div className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b">
        <p className="font-mono-tech text-xs text-accent mb-2">Experience</p>
        <h1 className="font-display text-3xl md:text-4xl text-primary">
          Experience &amp; Timeline
        </h1>
        <p className="mt-2 text-sm text-secondary">
          This section stays hidden on your public portfolio until you add real roles, studies, or milestones.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface hairline p-6 md:p-8 space-y-6"
      >
        <h2 className="text-sm font-medium text-primary">
          {editingId ? 'Edit Entry' : 'Add Real Experience'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-secondary mb-2">Role / Title</label>
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Organization</label>
            <input
              type="text"
              value={form.organization}
              onChange={(e) =>
                setForm((p) => ({ ...p, organization: e.target.value }))
              }
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Period</label>
            <input
              type="text"
              value={form.period}
              onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
              placeholder="e.g., 2026 — Present"
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'Save Changes' : 'Add Entry'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2.5 text-xs text-secondary hover:text-primary border border-strong cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="divide-subtle hairline-t hairline-b">
        {ordered.length === 0 ? (
          <p className="py-10 text-sm text-secondary">
            No experience entries added. The public site stays completely free of fabricated history.
          </p>
        ) : (
          ordered.map((item) => (
            <div
              key={item.id}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="font-mono-tech text-xs text-secondary">{item.period}</p>
                <p className="font-display text-xl text-primary mt-0.5">{item.role}</p>
                <p className="text-xs text-accent mt-0.5">{item.organization}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item.id);
                    setForm({
                      role: item.role,
                      organization: item.organization,
                      period: item.period,
                      location: item.location,
                      description: item.description,
                    });
                  }}
                  aria-label="Edit entry"
                  className="p-2 hairline text-secondary hover:text-primary cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label="Delete entry"
                  className="p-2 hairline text-secondary hover:text-accent cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Experience Entry?"
        message={`Remove "${deleteTarget?.role ?? ''}" from your timeline?`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify('Entry removed.');
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
