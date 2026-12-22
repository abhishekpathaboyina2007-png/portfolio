import { FormEvent, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AboutData } from '../../types/portfolio';
import { SaveResult } from '../../hooks/usePortfolioStore';

interface AboutViewProps {
  about: AboutData;
  onSave: (about: AboutData) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function AboutView({ about, onSave, onNotify }: AboutViewProps) {
  const [form, setForm] = useState<AboutData>(about);
  const [newInterest, setNewInterest] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = {
      ...form,
      paragraphs: form.paragraphs.map((p) => p.trim()).filter(Boolean),
      interests: form.interests.map((i) => i.trim()).filter(Boolean),
    };
    const res = onSave(cleaned);
    if (res.ok) {
      setForm(cleaned);
      onNotify('About Me section saved.');
    } else {
      onNotify(res.error ?? 'Could not save About content.', 'error');
    }
  };

  const addInterest = () => {
    const trimmed = newInterest.trim();
    if (!trimmed) return;
    setForm((p) => ({ ...p, interests: [...p.interests, trimmed] }));
    setNewInterest('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b flex items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">About Me</p>
          <h1 className="font-display text-3xl md:text-4xl text-primary">
            Editorial Narrative
          </h1>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Save About
        </button>
      </div>

      <div>
        <label className="block text-xs text-secondary mb-2">Section Heading</label>
        <input
          type="text"
          value={form.heading}
          onChange={(e) => setForm((p) => ({ ...p, heading: e.target.value }))}
          className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs text-secondary mb-2">Lead Introduction</label>
        <textarea
          rows={3}
          value={form.lead}
          onChange={(e) => setForm((p) => ({ ...p, lead: e.target.value }))}
          className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs text-secondary">Body Paragraphs</label>
          <button
            type="button"
            onClick={() => setForm((p) => ({ ...p, paragraphs: [...p.paragraphs, ''] }))}
            className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Paragraph</span>
          </button>
        </div>
        {form.paragraphs.map((para, idx) => (
          <div key={idx} className="flex gap-3 items-start">
            <textarea
              rows={3}
              value={para}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  paragraphs: p.paragraphs.map((item, i) =>
                    i === idx ? e.target.value : item
                  ),
                }))
              }
              className="flex-1 bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
            />
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  paragraphs: p.paragraphs.filter((_, i) => i !== idx),
                }))
              }
              aria-label="Remove paragraph"
              className="p-3 text-secondary hover:text-accent hairline transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs text-secondary mb-2">
          Creative Philosophy Quote
        </label>
        <textarea
          rows={2}
          value={form.philosophy}
          onChange={(e) => setForm((p) => ({ ...p, philosophy: e.target.value }))}
          className="w-full bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
        />
      </div>

      <div className="space-y-4 pt-4 hairline-t">
        <label className="block text-xs text-secondary">Core Interests List</label>
        <div className="flex gap-3">
          <input
            type="text"
            value={newInterest}
            onChange={(e) => setNewInterest(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addInterest();
              }
            }}
            placeholder="Add an interest (e.g., Computer Vision)"
            className="flex-1 bg-surface border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={addInterest}
            className="px-5 py-3 border border-strong hover:border-accent text-xs text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Add
          </button>
        </div>

        <ul className="divide-subtle hairline-t hairline-b">
          {form.interests.map((interest, idx) => (
            <li
              key={`${interest}-${idx}`}
              className="py-3 flex items-center justify-between gap-4 text-sm text-primary"
            >
              <span>{interest}</span>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    interests: p.interests.filter((_, i) => i !== idx),
                  }))
                }
                aria-label={`Remove ${interest}`}
                className="text-secondary hover:text-accent transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
